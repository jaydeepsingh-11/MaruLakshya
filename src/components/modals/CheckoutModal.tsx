import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Loader2,
  ShieldCheck,
  Tag,
  Wallet,
  X,
} from 'lucide-react';
import {
  CouponItem,
  OrderRecord,
  PricingPlan,
  SiteSettings,
  UserProfile,
} from '../../types';
import {
  createOrderInSupabase,
  fulfillZeroRupeeOrderInSupabase,
  validateCouponForCheckout,
} from '../../lib/supabaseData';
import { localizePlan, useLanguage } from '../../contexts/LanguageContext';

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id?: string;
  prefill?: {
    name?: string;
    email?: string;
  };
  theme?: {
    color?: string;
  };
  handler: (response: RazorpaySuccessResponse) => void;
  modal?: {
    ondismiss?: () => void;
  };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayCheckoutOptions) => { open: () => void };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function buildIdempotencyKey(userId: string, planId: string): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 12)
      : `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  return `ml_${userId.slice(0, 8)}_${planId}_${randomPart}`;
}

interface CheckoutModalProps {
  isOpen: boolean;
  plan: PricingPlan | null;
  user: UserProfile;
  authToken: string | null;
  coupons: CouponItem[];
  siteSettings: SiteSettings;
  onClose: () => void;
  onOrderSuccess: (params: {
    order: OrderRecord;
    activatedPlan?: PricingPlan['id'];
    nextWalletBalance?: number;
  }) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  plan,
  user,
  authToken,
  coupons,
  siteSettings,
  onClose,
  onOrderSuccess,
}) => {
  const { t, isHi } = useLanguage();
  const localizedPlan = plan ? localizePlan(plan, isHi) : null;
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<CouponItem | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponChecking, setCouponChecking] = useState(false);

  const [useWallet, setUseWallet] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState('');
  const [processing, setProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const razorpayKeyId = String(import.meta.env.VITE_RAZORPAY_KEY_ID || '').trim();
  const isRazorpayConfigured = razorpayKeyId.length > 0 && razorpayKeyId !== 'MY_RAZORPAY_KEY_ID';

  useEffect(() => {
    if (isOpen && plan) {
      setCouponInput('');
      setAppliedCoupon(null);
      setDiscountAmount(0);
      setCouponError('');
      setUseWallet(false);
      setCheckoutError('');
      setCompletedOrder(null);
      setIdempotencyKey(buildIdempotencyKey(user.id, plan.id));
    }
  }, [isOpen, plan, user.id]);

  const priceBreakdown = useMemo(() => {
    if (!plan) {
      return { original: 0, discount: 0, walletApplied: 0, finalPayable: 0 };
    }
    const original = Math.max(0, Math.round(plan.priceInr));
    const discount = Math.min(original, Math.max(0, Math.round(discountAmount)));
    const afterDiscount = Math.max(0, original - discount);
    const walletApplied = useWallet ? Math.min(afterDiscount, Math.max(0, user.walletBalance)) : 0;
    const finalPayable = Math.max(0, afterDiscount - walletApplied);
    return { original, discount, walletApplied, finalPayable };
  }, [plan, discountAmount, useWallet, user.walletBalance]);

  if (!isOpen || !plan) return null;

  const regenerateIdempotencyKey = () => {
    setIdempotencyKey(buildIdempotencyKey(user.id, plan.id));
  };

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (couponChecking) return;
    setCouponError('');
    setCouponChecking(true);

    try {
      const result = await validateCouponForCheckout({
        code: couponInput,
        plan,
        user,
        localCoupons: coupons,
      });

      if (!result.valid || !result.coupon) {
        setAppliedCoupon(null);
        setDiscountAmount(0);
        setCouponError(result.error || 'Coupon is invalid.');
      } else {
        setAppliedCoupon(result.coupon);
        setDiscountAmount(result.discountAmount);
        setCouponError('');
        regenerateIdempotencyKey();
      }
    } finally {
      setCouponChecking(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
    setCouponInput('');
    setCouponError('');
    regenerateIdempotencyKey();
  };

  const handleToggleWallet = (checked: boolean) => {
    setUseWallet(checked);
    regenerateIdempotencyKey();
  };

  const handleProceedPayment = async () => {
    if (processing) return;
    setCheckoutError('');
    setProcessing(true);

    try {
      // 1. Create or retrieve idempotent order row in Supabase
      const { order, error: createErr } = await createOrderInSupabase({
        user,
        plan,
        idempotencyKey,
        originalAmount: priceBreakdown.original,
        discountAmount: priceBreakdown.discount,
        walletApplied: priceBreakdown.walletApplied,
        finalAmount: priceBreakdown.finalPayable,
        couponCode: appliedCoupon?.code,
      });

      if (createErr || !order) {
        console.error('[CheckoutModal] Supabase order insert error:', createErr);
        throw new Error(createErr || 'Could not create checkout order in Supabase.');
      }

      // 2. If Final Payable is ₹0 (covered 100% by coupon/wallet)
      if (priceBreakdown.finalPayable === 0) {
        let verifiedViaServer = false;
        if (authToken) {
          try {
            const resp = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${authToken}`,
              },
              body: JSON.stringify({ action: 'verify', orderId: order.id }),
            });
            if (resp.ok) {
              const data = (await resp.json()) as { order?: OrderRecord };
              verifiedViaServer = true;
              const finalOrder: OrderRecord = {
                ...order,
                ...(data.order || {}),
                status: 'paid',
              };
              const nextWallet = Math.max(0, user.walletBalance - priceBreakdown.walletApplied);
              setCompletedOrder(finalOrder);
              onOrderSuccess({
                order: finalOrder,
                activatedPlan: plan.id,
                nextWalletBalance: nextWallet,
              });
              return;
            }
          } catch {
            // Fall through to Supabase direct ₹0 fulfillment in local preview
          }
        }

        if (!verifiedViaServer) {
          const fallback = await fulfillZeroRupeeOrderInSupabase({
            order,
            user,
            coupon: appliedCoupon || undefined,
          });
          if (!fallback.ok || !fallback.updatedOrder) {
            throw new Error(fallback.error || 'Failed to activate ₹0 order.');
          }
          setCompletedOrder(fallback.updatedOrder);
          onOrderSuccess({
            order: fallback.updatedOrder,
            activatedPlan: plan.id,
            nextWalletBalance: fallback.nextWalletBalance,
          });
        }
        return;
      }

      // 3. Safe fallback when VITE_RAZORPAY_KEY_ID is not configured yet
      if (!isRazorpayConfigured) {
        setCompletedOrder(order);
        onOrderSuccess({ order });
        return;
      }

      // 4. Create Razorpay Order on /api/verify-payment & launch Razorpay Checkout
      const scriptReady = await loadRazorpayScript();
      if (!scriptReady || !window.Razorpay) {
        throw new Error('Unable to load Razorpay Checkout script. Please check your network and retry.');
      }

      let razorpayOrderId: string | undefined;
      if (authToken) {
        const orderRes = await fetch('/api/verify-payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            action: 'create_razorpay_order',
            orderId: order.id,
          }),
        });
        const orderJson = (await orderRes.json().catch(() => ({}))) as {
          razorpayOrderId?: string;
          error?: string;
        };
        if (!orderRes.ok) {
          throw new Error(
            orderJson.error ||
              'Server-side Razorpay order initialization failed. Ensure RAZORPAY_KEY_SECRET and SUPABASE_SERVICE_ROLE_KEY are configured.'
          );
        }
        razorpayOrderId = orderJson.razorpayOrderId;
      }

      await new Promise<void>((resolve, reject) => {
        const RazorpayCtor = window.Razorpay!;
        const rzp = new RazorpayCtor({
          key: razorpayKeyId,
          amount: priceBreakdown.finalPayable * 100,
          currency: 'INR',
          name: siteSettings.siteName,
          description: `${plan.name} (${plan.cadence})`,
          ...(razorpayOrderId ? { order_id: razorpayOrderId } : {}),
          prefill: {
            name: user.name,
            email: user.email,
          },
          theme: {
            color: '#C2410C',
          },
          handler: async (rzpResponse) => {
            try {
              const verifyRes = await fetch('/api/verify-payment', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
                },
                body: JSON.stringify({
                  action: 'verify',
                  orderId: order.id,
                  razorpay_order_id: rzpResponse.razorpay_order_id || razorpayOrderId || '',
                  razorpay_payment_id: rzpResponse.razorpay_payment_id,
                  razorpay_signature: rzpResponse.razorpay_signature || '',
                }),
              });
              const verifyJson = (await verifyRes.json().catch(() => ({}))) as {
                ok?: boolean;
                error?: string;
              };
              if (!verifyRes.ok || !verifyJson.ok) {
                reject(
                  new Error(
                    verifyJson.error || 'Payment verification failed on server. Please contact support.'
                  )
                );
                return;
              }
              const paidOrder: OrderRecord = {
                ...order,
                razorpayOrderId: rzpResponse.razorpay_order_id || razorpayOrderId,
                razorpayPaymentId: rzpResponse.razorpay_payment_id,
                status: 'paid',
                paidAt: new Date().toISOString(),
              };
              const nextWallet = Math.max(0, user.walletBalance - priceBreakdown.walletApplied);
              setCompletedOrder(paidOrder);
              onOrderSuccess({
                order: paidOrder,
                activatedPlan: plan.id,
                nextWalletBalance: nextWallet,
              });
              resolve();
            } catch (verifyErr) {
              reject(verifyErr);
            }
          },
          modal: {
            ondismiss: () => {
              reject(new Error('Razorpay payment window was closed before completion.'));
            },
          },
        });
        rzp.open();
      });
    } catch (err) {
      setCheckoutError(
        err instanceof Error ? err.message : 'Unable to process checkout right now.'
      );
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-heading"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#FED7AA] rounded-2xl max-w-lg w-full shadow-xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#FFFBEB] border-b border-[#FED7AA] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#C2410C] text-white flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 id="checkout-modal-heading" className="text-base font-bold text-[#29150B] truncate">
                {completedOrder
                  ? t('orderConfirmation')
                  : `${t('checkoutTitle')} · ${localizedPlan?.name || plan.name}`}
              </h2>
              <p className="text-xs text-[#7C2D12]/80 truncate">
                {siteSettings.siteName} · {t('secureUpgrade')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-[#FED7AA] bg-white text-[#7C2D12] hover:bg-[#FEF3C7] cursor-pointer"
            aria-label="Close checkout"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {completedOrder ? (
            <div className="space-y-4">
              <div
                className={`rounded-2xl p-4 border flex items-start gap-3 ${
                  completedOrder.status === 'paid'
                    ? 'bg-[#F0FDF4] border-[#86EFAC] text-[#15803D]'
                    : 'bg-[#FFFBEB] border-[#FDE68A] text-[#7C2D12]'
                }`}
              >
                {completedOrder.status === 'paid' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                )}
                <div className="space-y-1 text-xs">
                  <p className="text-sm font-bold">
                    {completedOrder.status === 'paid'
                      ? `${localizedPlan?.name || plan.name} ${t('orderActivated')}`
                      : t('orderSavedFallback')}
                  </p>
                  <p>
                    {completedOrder.status === 'paid'
                      ? isHi
                        ? 'आपका सब्सक्रिप्शन अपडेट हो गया है और आपकी रसीद "खाता / वॉलेट" टैब में उपलब्ध है।'
                        : 'Your subscription has been updated in your account and your receipt is available in Account / Wallet.'
                      : isHi
                        ? 'क्योंकि VITE_RAZORPAY_KEY_ID अभी कॉन्फ़िगर नहीं है, आपका ऑर्डर सुरक्षित रूप से लॉग हो गया है लेकिन पेड एक्सेस सक्रिय नहीं किया गया है।'
                        : 'Because VITE_RAZORPAY_KEY_ID is not configured yet, your order was safely logged with an idempotency key without activating paid access.'}
                  </p>
                </div>
              </div>

              <div className="bg-[#FFFBEB] border border-[#FED7AA] rounded-xl p-4 space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#7C2D12]/80">{t('receiptRef')}</span>
                  <span className="font-mono-num font-bold text-[#29150B]">
                    {completedOrder.receiptNumber || completedOrder.id.slice(0, 12)}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#7C2D12]/80">{t('idempotencyKeyLabel')}</span>
                  <span className="font-mono-num text-[#5C3A28] truncate max-w-[210px]">
                    {completedOrder.idempotencyKey}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#7C2D12]/80">{t('finalAmountLabel')}</span>
                  <span className="font-mono-num font-bold text-[#C2410C]">
                    ₹{completedOrder.finalAmount}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[44px] bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-semibold rounded-xl cursor-pointer"
              >
                {t('done')}
              </button>
            </div>
          ) : (
            <>
              {/* Plan Summary */}
              <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#C2410C]">{localizedPlan?.audience || plan.audience}</p>
                  <p className="text-base font-bold text-[#29150B] truncate">{localizedPlan?.name || plan.name}</p>
                  <p className="text-xs text-[#5C3A28]">{localizedPlan?.cadence || plan.cadence}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-2xl font-bold font-mono-num text-[#7C2D12]">₹{plan.priceInr}</p>
                </div>
              </div>

              {/* Coupon / Promo Code Box */}
              <div className="space-y-2">
                <label
                  htmlFor="checkout-coupon"
                  className="text-xs font-semibold text-[#7C2D12] flex items-center gap-1.5"
                >
                  <Tag className="w-3.5 h-3.5 text-[#C2410C]" />
                  <span>{t('promoLabel')}</span>
                </label>

                {appliedCoupon ? (
                  <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-[#F0FDF4] border border-[#86EFAC] rounded-xl text-xs">
                    <div className="flex items-center gap-2 text-[#15803D] font-semibold">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        <strong>{appliedCoupon.code}</strong> {isHi ? 'लागू हुआ' : 'applied'} (
                        {appliedCoupon.discountType === 'flat'
                          ? `₹${appliedCoupon.discountValue} ${isHi ? 'छूट' : 'off'}`
                          : `${appliedCoupon.discountValue}% ${isHi ? 'छूट' : 'off'}`}
                        )
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="text-xs font-bold text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      {t('remove')}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex items-center gap-2">
                    <input
                      id="checkout-coupon"
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder={t('promoPlaceholder')}
                      className="flex-1 min-w-0 px-3.5 py-2.5 text-sm font-mono-num uppercase bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                    />
                    <button
                      type="submit"
                      disabled={couponChecking || !couponInput.trim()}
                      className="min-h-[42px] px-4 py-2 text-xs font-semibold bg-[#7C2D12] hover:bg-[#5C1F0C] disabled:opacity-50 text-white rounded-xl cursor-pointer shrink-0"
                    >
                      {couponChecking ? (isHi ? 'जांच...' : 'Checking...') : t('apply')}
                    </button>
                  </form>
                )}

                {couponError && (
                  <p className="text-xs text-[#B91C1C] font-medium flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{couponError}</span>
                  </p>
                )}
              </div>

              {/* Wallet Balance Toggle */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#FFFBEB] border border-[#FED7AA] rounded-xl">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Wallet className="w-4 h-4 text-[#C2410C] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#29150B]">{t('walletBalanceLabel')}</p>
                    <p className="text-[11px] text-[#7C2D12]/80 font-mono-num">
                      {t('availableLabel')}: ₹{user.walletBalance}
                    </p>
                  </div>
                </div>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useWallet}
                    disabled={user.walletBalance <= 0}
                    onChange={(e) => handleToggleWallet(e.target.checked)}
                    className="w-4 h-4 accent-[#C2410C] cursor-pointer disabled:opacity-40"
                  />
                  <span className="text-xs font-semibold text-[#7C2D12]">
                    {user.walletBalance > 0 ? t('apply') : t('emptyLabel')}
                  </span>
                </label>
              </div>

              {/* Instant Price Breakdown */}
              <div className="border-t border-b border-[#FDE68A] py-3.5 space-y-2 text-sm">
                <div className="flex justify-between text-[#5C3A28]">
                  <span>{t('originalPrice')}</span>
                  <span className="font-mono-num">₹{priceBreakdown.original}</span>
                </div>
                <div className="flex justify-between text-[#15803D]">
                  <span>{t('couponDiscount')}</span>
                  <span className="font-mono-num">-₹{priceBreakdown.discount}</span>
                </div>
                <div className="flex justify-between text-[#15803D]">
                  <span>{t('walletApplied')}</span>
                  <span className="font-mono-num">-₹{priceBreakdown.walletApplied}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#FDE68A] text-base font-bold text-[#29150B]">
                  <span>{t('finalPayable')}</span>
                  <span className="font-mono-num text-[#C2410C]">₹{priceBreakdown.finalPayable}</span>
                </div>
              </div>

              {!isRazorpayConfigured && priceBreakdown.finalPayable > 0 && (
                <div className="bg-[#FFFBEB] border border-[#F59E0B]/50 rounded-xl p-3.5 text-xs text-[#7C2D12] flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {isHi ? (
                      <>
                        <strong>Razorpay प्रीव्यू सूचना:</strong> <code>VITE_RAZORPAY_KEY_ID</code> अभी
                        कॉन्फ़िगर नहीं है। लाइव भुगतान शुरू करने हेतु इसे एनवायरनमेंट वेरिएबल में जोड़ें।
                        नीचे क्लिक करने पर Supabase में लंबित ऑर्डर सुरक्षित रूप से दर्ज होगा।
                      </>
                    ) : (
                      <>
                        <strong>Razorpay preview notice:</strong> <code>VITE_RAZORPAY_KEY_ID</code> is
                        not configured yet. Add it to your environment variables to open live Razorpay
                        Checkout. Clicking below logs a pending idempotent order in Supabase.
                      </>
                    )}
                  </p>
                </div>
              )}

              {checkoutError && (
                <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] rounded-xl px-4 py-3 text-xs font-medium">
                  {checkoutError}
                </div>
              )}

              <div className="space-y-2">
                <button
                  type="button"
                  disabled={processing}
                  onClick={handleProceedPayment}
                  className="w-full min-h-[46px] px-4 py-2.5 bg-[#C2410C] hover:bg-[#9A3412] disabled:opacity-60 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {processing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t('processingPayment')}</span>
                    </>
                  ) : priceBreakdown.finalPayable === 0 ? (
                    <span>{t('confirmZeroPay')}</span>
                  ) : isRazorpayConfigured ? (
                    <span>{t('payWithRazorpay')} (₹{priceBreakdown.finalPayable})</span>
                  ) : (
                    <span>
                      {isHi
                        ? `लंबित ऑर्डर दर्ज करें (₹${priceBreakdown.finalPayable})`
                        : `Record Idempotent Order (₹${priceBreakdown.finalPayable})`}
                    </span>
                  )}
                </button>

                <p className="text-[11px] text-center text-[#7C2D12]/75 flex items-center justify-center gap-1.5 font-mono-num">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
                  <span>
                    {isHi ? 'सुरक्षित ऑर्डर संरक्षण · कुंजी' : 'Idempotent Order Protection · Key'}{' '}
                    {idempotencyKey.slice(-10)}
                  </span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
