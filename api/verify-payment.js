import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

export const config = {
  api: {
    bodyParser: true,
  },
};

function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    console.warn('[VerifyPayment] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables.');
    return { client: null, configError: 'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY on server.' };
  }
  const anonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  if (anonKey && serviceKey.trim() === anonKey.trim()) {
    console.error('[VerifyPayment] SUPABASE_SERVICE_ROLE_KEY matches the public anon key!');
    return {
      client: null,
      configError:
        'SUPABASE_SERVICE_ROLE_KEY is set to the public anon key. Please replace it with the secret service_role key in Vercel Environment Variables.',
    };
  }
  const client = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return { client, configError: null };
}

function formatDbErrorMessage(dbError, orderId) {
  if (!dbError) return `Order not found for ID: ${orderId}`;
  const msg = String(dbError.message || '');
  const code = String(dbError.code || '');
  if (code === '42501' || msg.toLowerCase().includes('permission denied')) {
    return (
      `Database permission denied for table "orders" (code ${code || '42501'}). ` +
      'Run the GRANT SQL permissions in Supabase SQL Editor and verify SUPABASE_SERVICE_ROLE_KEY is your secret service_role key (not the anon key).'
    );
  }
  return `Order lookup failed for ID: ${orderId}. DB Error: ${msg}`;
}

function safeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifyRazorpaySignature({ orderId, paymentId, signature, secret }) {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  return safeEqualHex(expected, signature);
}

async function findOrder({ supabaseAdmin, orderId, razorpayOrderId, userId }) {
  const searchId = orderId || razorpayOrderId;
  if (!searchId) {
    return { order: null, error: { message: 'No order identifier provided' } };
  }

  // 1. Try matching by id (UUID) or razorpay_order_id with user_id check
  let query = supabaseAdmin.from('orders').select('*');
  if (String(searchId).includes('-')) {
    query = query.eq('id', searchId);
  } else {
    query = query.or(`id.eq.${searchId},razorpay_order_id.eq.${searchId}`);
  }

  if (userId) {
    query = query.eq('user_id', userId);
  }

  let { data, error } = await query.maybeSingle();

  if (error) {
    console.error('[VerifyPayment] Supabase order query error:', {
      message: error.message,
      code: error.code,
      details: error.details,
      searchId,
    });
  }

  // 2. Fallback: If not found with user_id constraint (and no permission error), try searching globally by searchId
  let finalError = error || null;
  if (!data && (!error || error.code !== '42501')) {
    const isUuidLike = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(searchId));
    const globalQuery = supabaseAdmin
      .from('orders')
      .select('*')
      .or(
        isUuidLike
          ? `id.eq.${searchId},razorpay_order_id.eq.${searchId}`
          : `razorpay_order_id.eq.${searchId}`
      );

    const globalRes = await globalQuery.maybeSingle();
    if (globalRes.error) {
      console.error('[VerifyPayment] Global Supabase order query error:', {
        message: globalRes.error.message,
        code: globalRes.error.code,
        details: globalRes.error.details,
        searchId,
      });
      finalError = finalError || globalRes.error;
    }
    data = globalRes.data;
  }

  return { order: data, error: finalError };
}

async function fulfillPaidOrder({ supabaseAdmin, orderId, razorpayPaymentId, paymentMethod = 'razorpay' }) {
  const { order, error: orderErr } = await findOrder({
    supabaseAdmin,
    orderId,
  });

  if (orderErr) {
    console.error('[VerifyPayment] fulfillPaidOrder error:', orderErr.message, orderErr.code);
  }

  if (!order) {
    const isPermissionErr =
      orderErr?.code === '42501' ||
      String(orderErr?.message || '').toLowerCase().includes('permission denied');
    return {
      status: isPermissionErr ? 500 : 404,
      body: { error: formatDbErrorMessage(orderErr, orderId) },
    };
  }

  // Idempotency guard: never fulfill the same order twice
  if (order.status === 'paid') {
    return { status: 200, body: { ok: true, alreadyFulfilled: true, order } };
  }

  const paidAt = new Date().toISOString();
  const receiptNumber =
    order.receipt_number || `ML-${new Date().getFullYear()}-${String(order.id).slice(0, 8).toUpperCase()}`;

  const { data: updatedOrder, error: updateErr } = await supabaseAdmin
    .from('orders')
    .update({
      status: 'paid',
      razorpay_payment_id: razorpayPaymentId || order.razorpay_payment_id || null,
      payment_method: paymentMethod,
      receipt_number: receiptNumber,
      paid_at: paidAt,
    })
    .eq('id', order.id)
    .select('*')
    .single();

  if (updateErr) {
    console.error('[VerifyPayment] Failed to update order status:', updateErr.message, updateErr.code);
    return { status: 500, body: { error: `Failed to update order status: ${updateErr.message}` } };
  }

  // 1. Activate user's plan in profiles
  await supabaseAdmin
    .from('profiles')
    .update({ plan: order.plan_id })
    .eq('id', order.user_id);

  // 2. Debit applied wallet balance if used
  if (Number(order.wallet_applied) > 0) {
    const { data: buyerProfile } = await supabaseAdmin
      .from('profiles')
      .select('wallet_balance')
      .eq('id', order.user_id)
      .maybeSingle();

    const currentBalance = Number(buyerProfile?.wallet_balance || 0);
    const nextBalance = Math.max(0, currentBalance - Number(order.wallet_applied));

    await supabaseAdmin
      .from('profiles')
      .update({ wallet_balance: nextBalance })
      .eq('id', order.user_id);

    await supabaseAdmin.from('wallet_transactions').insert({
      user_id: order.user_id,
      type: 'debit',
      amount: Number(order.wallet_applied),
      points: 0,
      reason: `Applied toward ${order.plan_name} (${receiptNumber})`,
      reference_id: String(order.id),
    });
  }

  // 3. Increment coupon usage and log 15% creator commission for paid orders (amount > 0)
  if (order.coupon_code) {
    const { data: coupon } = await supabaseAdmin
      .from('coupons')
      .select('*')
      .eq('code', order.coupon_code)
      .maybeSingle();

    if (coupon) {
      await supabaseAdmin
        .from('coupons')
        .update({ used_count: Number(coupon.used_count || 0) + 1 })
        .eq('id', coupon.id);

      const finalAmount = Number(order.final_amount || 0);
      const isSelfReferral = coupon.creator_user_id && coupon.creator_user_id === order.user_id;

      if (finalAmount > 0 && coupon.creator_user_id && !isSelfReferral) {
        const commissionAmount = Math.round(finalAmount * 0.15);
        if (commissionAmount > 0) {
          await supabaseAdmin.from('creator_commissions').upsert(
            {
              creator_user_id: coupon.creator_user_id,
              creator_name: coupon.creator_name || 'Creator Partner',
              coupon_code: coupon.code,
              order_id: order.id,
              buyer_user_id: order.user_id,
              buyer_name: order.user_name || 'Student',
              order_amount: finalAmount,
              commission_rate: 0.15,
              commission_amount: commissionAmount,
              status: 'pending',
            },
            { onConflict: 'order_id' }
          );
        }
      }
    }
  }

  // 4. Credit referral reward to referrer (on first paid order > 0)
  if (Number(order.final_amount || 0) > 0) {
    const { data: buyer } = await supabaseAdmin
      .from('profiles')
      .select('referred_by_code, full_name')
      .eq('id', order.user_id)
      .maybeSingle();

    if (buyer?.referred_by_code) {
      const { data: referrer } = await supabaseAdmin
        .from('profiles')
        .select('id, wallet_balance, reward_points')
        .ilike('referral_code', buyer.referred_by_code)
        .maybeSingle();

      if (referrer && referrer.id !== order.user_id) {
        const rewardInr = 50;
        const rewardPts = 50;
        await supabaseAdmin
          .from('profiles')
          .update({
            wallet_balance: Number(referrer.wallet_balance || 0) + rewardInr,
            reward_points: Number(referrer.reward_points || 0) + rewardPts,
          })
          .eq('id', referrer.id);

        await supabaseAdmin.from('wallet_transactions').insert({
          user_id: referrer.id,
          type: 'credit',
          amount: rewardInr,
          points: rewardPts,
          reason: `Referral reward for ${buyer.full_name || 'Aspirant'}'s plan upgrade`,
          reference_id: String(order.id),
        });
      }
    }
  }

  return { status: 200, body: { ok: true, order: updatedOrder } };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { client: supabaseAdmin, configError: supabaseConfigError } = getSupabaseAdmin();
  const razorpayKeyId = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID;
  const razorpaySecret = process.env.RAZORPAY_KEY_SECRET;
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

  // 1. Handle Razorpay Webhook Events
  const webhookSignature = req.headers['x-razorpay-signature'];
  if (webhookSignature) {
    if (!webhookSecret || !supabaseAdmin) {
      return res.status(503).json({ error: 'Webhook verification secrets not configured.' });
    }

    const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
    const expectedWebhookSig = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBody)
      .digest('hex');

    if (!safeEqualHex(expectedWebhookSig, String(webhookSignature))) {
      return res.status(401).json({ error: 'Invalid webhook signature.' });
    }

    const eventPayload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const eventName = eventPayload.event;

    if (eventName === 'payment.captured') {
      const paymentEntity = eventPayload.payload?.payment?.entity;
      const rzpOrderId = paymentEntity?.order_id;
      const rzpPaymentId = paymentEntity?.id;
      if (rzpOrderId) {
        const { order } = await findOrder({
          supabaseAdmin,
          razorpayOrderId: rzpOrderId,
        });
        if (order) {
          await fulfillPaidOrder({
            supabaseAdmin,
            orderId: order.id,
            razorpayPaymentId: rzpPaymentId,
          });
        }
      }
    } else if (eventName === 'refund.processed' || eventName === 'payment.refunded') {
      const paymentEntity = eventPayload.payload?.payment?.entity;
      const rzpPaymentId = paymentEntity?.id;
      if (rzpPaymentId) {
        const { data: refundedOrder } = await supabaseAdmin
          .from('orders')
          .update({ status: 'refunded' })
          .eq('razorpay_payment_id', rzpPaymentId)
          .select('id')
          .maybeSingle();

        if (refundedOrder) {
          await supabaseAdmin
            .from('creator_commissions')
            .update({ status: 'void' })
            .eq('order_id', refundedOrder.id);
        }
      }
    }

    return res.status(200).json({ received: true });
  }

  // 2. Authenticated Client Checkout Endpoints
  const authHeader = req.headers.authorization || '';
  const accessToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!supabaseAdmin) {
    return res.status(503).json({
      configured: false,
      error:
        supabaseConfigError ||
        'Server-side Supabase credentials (SUPABASE_SERVICE_ROLE_KEY) are not configured yet.',
    });
  }

  if (!accessToken) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  const { data: authData, error: authErr } = await supabaseAdmin.auth.getUser(accessToken);
  if (authErr || !authData?.user) {
    return res.status(401).json({ error: 'Invalid or expired user session.' });
  }

  const callerId = authData.user.id;
  const body = req.body || {};
  const action = body.action || 'verify';

  // Action: Create Razorpay Order on server
  if (action === 'create_razorpay_order') {
    const { orderId } = body;
    if (!orderId) return res.status(400).json({ error: 'orderId is required.' });
    if (!razorpayKeyId || !razorpaySecret) {
      return res.status(503).json({
        configured: false,
        error: 'Razorpay server keys (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are not configured.',
      });
    }

    const { order, error: findErr } = await findOrder({
      supabaseAdmin,
      orderId,
      userId: callerId,
    });

    if (findErr) {
      console.error('[VerifyPayment] create_razorpay_order findOrder error:', findErr.message, findErr.code);
    }

    if (!order) {
      const isPermissionErr =
        findErr?.code === '42501' ||
        String(findErr?.message || '').toLowerCase().includes('permission denied');
      return res.status(isPermissionErr ? 500 : 404).json({
        error: formatDbErrorMessage(findErr, orderId),
      });
    }

    if (order.razorpay_order_id) {
      return res.status(200).json({ razorpayOrderId: order.razorpay_order_id });
    }

    const rzpResponse = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${Buffer.from(`${razorpayKeyId}:${razorpaySecret}`).toString('base64')}`,
      },
      body: JSON.stringify({
        amount: Math.max(100, Number(order.final_amount) * 100),
        currency: 'INR',
        receipt: order.idempotency_key.slice(0, 40),
        notes: {
          supabase_order_id: order.id,
          plan_id: order.plan_id,
          user_id: callerId,
        },
      }),
    });

    const rzpData = await rzpResponse.json();
    if (!rzpResponse.ok || !rzpData?.id) {
      return res.status(502).json({ error: rzpData?.error?.description || 'Failed to create Razorpay order.' });
    }

    await supabaseAdmin
      .from('orders')
      .update({ razorpay_order_id: rzpData.id })
      .eq('id', order.id);

    return res.status(200).json({ razorpayOrderId: rzpData.id });
  }

  // Action: Admin Refund -> Mark Order Refunded & Void Creator Commission
  if (action === 'refund') {
    const { data: callerProfile } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', callerId)
      .maybeSingle();

    if (callerProfile?.role !== 'admin') {
      return res.status(403).json({ error: 'Admin privileges required to process refunds.' });
    }

    const { orderId } = body;
    if (!orderId) return res.status(400).json({ error: 'orderId is required.' });

    const { data: refundedOrder, error: refundErr } = await supabaseAdmin
      .from('orders')
      .update({ status: 'refunded' })
      .eq('id', orderId)
      .select('*')
      .single();

    if (refundErr || !refundedOrder) {
      return res.status(404).json({ error: `Order not found: ${orderId}` });
    }

    await supabaseAdmin
      .from('creator_commissions')
      .update({ status: 'void' })
      .eq('order_id', refundedOrder.id);

    return res.status(200).json({ ok: true, order: refundedOrder });
  }

  // Default Action: Verify Razorpay Signature & Fulfill Order
  const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;
  if (!orderId && !razorpay_order_id) {
    return res.status(400).json({ error: 'orderId or razorpay_order_id is required.' });
  }

  const { order: existingOrder, error: findErr } = await findOrder({
    supabaseAdmin,
    orderId,
    razorpayOrderId: razorpay_order_id,
    userId: callerId,
  });

  if (findErr) {
    console.error('[VerifyPayment] Default action findOrder error:', findErr.message, findErr.code);
  }

  if (!existingOrder) {
    const isPermissionErr =
      findErr?.code === '42501' ||
      String(findErr?.message || '').toLowerCase().includes('permission denied');
    return res.status(isPermissionErr ? 500 : 404).json({
      error: formatDbErrorMessage(findErr, orderId || razorpay_order_id),
    });
  }

  // Zero-rupee checkout covered 100% by coupon/wallet
  if (Number(existingOrder.final_amount) === 0) {
    const fulfilled = await fulfillPaidOrder({
      supabaseAdmin,
      orderId: existingOrder.id,
      razorpayPaymentId: 'ZERO_PAY_WALLET_COUPON',
      paymentMethod: 'wallet_coupon',
    });
    return res.status(fulfilled.status).json(fulfilled.body);
  }

  if (!razorpaySecret) {
    return res.status(503).json({
      configured: false,
      error: 'RAZORPAY_KEY_SECRET is not configured on the server.',
    });
  }

  const resolvedRzpOrderId = razorpay_order_id || existingOrder.razorpay_order_id;
  if (!resolvedRzpOrderId || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: 'Missing Razorpay payment signature fields.' });
  }

  const isValid = verifyRazorpaySignature({
    orderId: resolvedRzpOrderId,
    paymentId: razorpay_payment_id,
    signature: razorpay_signature,
    secret: razorpaySecret,
  });

  if (!isValid) {
    await supabaseAdmin
      .from('orders')
      .update({ status: 'failed' })
      .eq('id', existingOrder.id);
    return res.status(400).json({ error: 'Razorpay payment signature verification failed.' });
  }

  const fulfilled = await fulfillPaidOrder({
    supabaseAdmin,
    orderId: existingOrder.id,
    razorpayPaymentId: razorpay_payment_id,
    paymentMethod: 'razorpay',
  });

  return res.status(fulfilled.status).json(fulfilled.body);
}
