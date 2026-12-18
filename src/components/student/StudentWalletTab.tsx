import React, { useState } from 'react';
import {
  Award,
  Check,
  Copy,
  CreditCard,
  MousePointerClick,
  Printer,
  Receipt,
  RefreshCw,
  Share2,
  Sparkles,
  Wallet,
  X,
} from 'lucide-react';
import {
  CreatorCommission,
  OrderRecord,
  PricingPlan,
  SiteSettings,
  UserProfile,
  WalletTransaction,
} from '../../types';

interface StudentWalletTabProps {
  user: UserProfile;
  pricingPlans: PricingPlan[];
  orders: OrderRecord[];
  walletTransactions: WalletTransaction[];
  creatorCommissions: CreatorCommission[];
  siteSettings: SiteSettings;
  onUpgradePlanClick: (plan: PricingPlan) => void;
  onRefreshWalletData: () => void;
}

const getOrderStatusStyle = (status: OrderRecord['status']) => {
  if (status === 'paid') return 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]';
  if (status === 'refunded') return 'bg-[#F5F5F4] text-[#57534E] border-[#D6D3D1]';
  if (status === 'failed') return 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]';
  return 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]';
};

export const StudentWalletTab: React.FC<StudentWalletTabProps> = ({
  user,
  pricingPlans,
  orders,
  walletTransactions,
  creatorCommissions,
  siteSettings,
  onUpgradePlanClick,
  onRefreshWalletData,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [receiptOrder, setReceiptOrder] = useState<OrderRecord | null>(null);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const referralLink = `${origin}/?ref=${encodeURIComponent(user.referralCode)}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Prepare for RPSC & RSSB exams on ${siteSettings.siteName}! Use my invite link for Rajasthan mock tests & current affairs: ${referralLink}`
  )}`;

  const handleCopyText = async (text: string, type: 'link' | 'code') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'link') {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      } else {
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 2000);
      }
    } catch {
      // Fallback ignored
    }
  };

  const activePaidOrders = orders.filter((o) => o.status === 'paid');
  const nextUpgradePlan =
    pricingPlans.find((p) => p.id === (user.plan === 'free' ? 'single' : 'bundle')) ||
    pricingPlans.find((p) => p.priceInr > 0);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Account Overview & Quick Plan Strip */}
      <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-semibold text-[#C2410C]">Account, Wallet &amp; Referrals</p>
          <h2 className="text-lg sm:text-xl font-bold text-[#29150B] truncate">{user.name}</h2>
          <p className="text-xs text-[#5C3A28] truncate">
            {user.email} · {user.city} · Active Plan:{' '}
            <strong className="text-[#7C2D12] uppercase">{user.plan}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onRefreshWalletData}
            className="min-h-[40px] px-3.5 py-2 text-xs font-semibold bg-[#FFFBEB] border border-[#FED7AA] hover:border-[#C2410C] text-[#7C2D12] rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Ledger</span>
          </button>

          {nextUpgradePlan && user.plan !== 'bundle' && (
            <button
              type="button"
              onClick={() => onUpgradePlanClick(nextUpgradePlan)}
              className="min-h-[40px] px-4 py-2 text-xs font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Upgrade to {nextUpgradePlan.name}</span>
            </button>
          )}
        </div>
      </div>

      {/* 4-Metric Wallet & Referral KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
            <span className="font-semibold">Wallet Balance</span>
            <Wallet className="w-4 h-4 text-[#C2410C]" />
          </div>
          <p className="text-2xl font-bold font-mono-num text-[#29150B]">₹{user.walletBalance}</p>
          <p className="text-[11px] text-[#5C3A28]">Usable on paid plans</p>
        </div>

        <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
            <span className="font-semibold">Reward Points</span>
            <Award className="w-4 h-4 text-[#D97706]" />
          </div>
          <p className="text-2xl font-bold font-mono-num text-[#29150B]">{user.rewardPoints}</p>
          <p className="text-[11px] text-[#5C3A28]">Aspirant loyalty score</p>
        </div>

        <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
            <span className="font-semibold">Link Clicks</span>
            <MousePointerClick className="w-4 h-4 text-[#C2410C]" />
          </div>
          <p className="text-2xl font-bold font-mono-num text-[#29150B]">{user.referralClicks}</p>
          <p className="text-[11px] text-[#5C3A28]">Visits via your ?ref link</p>
        </div>

        <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#7C2D12]/80">
            <span className="font-semibold">Paid Orders</span>
            <Receipt className="w-4 h-4 text-[#15803D]" />
          </div>
          <p className="text-2xl font-bold font-mono-num text-[#29150B]">{activePaidOrders.length}</p>
          <p className="text-[11px] text-[#5C3A28]">Verified plan purchases</p>
        </div>
      </div>

      {/* Personal Referral Link & Share Card */}
      <div className="bg-white border border-[#FED7AA] rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-[#29150B]">
              Personal Referral Code &amp; Invite Link
            </h3>
            <p className="text-xs text-[#5C3A28]">
              Share your link with fellow Rajasthan aspirants. Earn ₹50 wallet balance + 50 reward points when a friend upgrades to a paid plan.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopyText(user.referralCode, 'code')}
            className="self-start sm:self-auto px-3 py-1.5 rounded-lg bg-[#FFFBEB] border border-[#FED7AA] hover:border-[#C2410C] text-xs font-mono-num font-bold text-[#C2410C] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{user.referralCode}</span>
            {copiedCode ? <Check className="w-3.5 h-3.5 text-[#15803D]" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <input
            type="text"
            readOnly
            value={referralLink}
            aria-label="Your personal referral link"
            className="flex-1 min-w-0 px-3.5 py-2.5 text-xs font-mono-num bg-[#FFFBEB] border border-[#FED7AA] rounded-xl text-[#29150B]"
          />
          <button
            type="button"
            onClick={() => handleCopyText(referralLink, 'link')}
            className="min-h-[42px] px-4 py-2 text-xs font-semibold bg-[#7C2D12] hover:bg-[#5C1F0C] text-white rounded-xl inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Copied Link' : 'Copy Link'}</span>
          </button>
          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noreferrer"
            className="min-h-[42px] px-4 py-2 text-xs font-semibold bg-[#15803D] hover:bg-[#166534] text-white rounded-xl inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Wallet Transactions Ledger */}
      <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-[#FED7AA] flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#29150B]">Wallet Transaction Ledger</h3>
            <p className="text-xs text-[#7C2D12]/80">Real-time credits and plan checkout deductions</p>
          </div>
          <span className="text-xs font-mono-num font-semibold text-[#C2410C]">
            {walletTransactions.length} Entries
          </span>
        </div>

        {walletTransactions.length === 0 ? (
          <div className="px-6 py-10 text-center space-y-1.5">
            <Wallet className="w-7 h-7 text-[#D97706] mx-auto opacity-80" />
            <p className="text-sm font-bold text-[#29150B]">No wallet transactions yet</p>
            <p className="text-xs text-[#5C3A28]">
              Referral rewards and wallet balance redemptions will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                  <th className="py-3 px-4 sm:px-6">Date</th>
                  <th className="py-3 px-4 sm:px-6">Reason</th>
                  <th className="py-3 px-4 sm:px-6">Type</th>
                  <th className="py-3 px-4 sm:px-6 text-right">Points</th>
                  <th className="py-3 px-4 sm:px-6 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FDE68A]">
                {walletTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-[#FFFBEB]/60">
                    <td className="py-3 px-4 sm:px-6 text-[#5C3A28] whitespace-nowrap font-mono-num">
                      {new Date(tx.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-3 px-4 sm:px-6 font-medium text-[#29150B]">{tx.reason}</td>
                    <td className="py-3 px-4 sm:px-6 font-semibold capitalize">
                      <span className={tx.type === 'credit' ? 'text-[#15803D]' : 'text-[#C2410C]'}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-right font-mono-num text-[#7C2D12]">
                      {tx.points > 0 ? `+${tx.points}` : '—'}
                    </td>
                    <td
                      className={`py-3 px-4 sm:px-6 text-right font-mono-num font-bold ${
                        tx.type === 'credit' ? 'text-[#15803D]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {tx.type === 'credit' ? `+₹${tx.amount}` : `-₹${tx.amount}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Plans & Payment History */}
      <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-[#FED7AA] flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#29150B]">Plans &amp; Payment History</h3>
            <p className="text-xs text-[#7C2D12]/80">Past Razorpay orders, status, and downloadable receipts</p>
          </div>
          <span className="text-xs font-mono-num font-semibold text-[#C2410C]">
            {orders.length} Orders
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="px-6 py-10 text-center space-y-2">
            <Receipt className="w-7 h-7 text-[#D97706] mx-auto opacity-80" />
            <p className="text-sm font-bold text-[#29150B]">No orders placed yet</p>
            <p className="text-xs text-[#5C3A28]">
              When you upgrade to Single Exam Access or All Exams Bundle, your receipt and payment history appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                  <th className="py-3 px-4 sm:px-6">Receipt / Date</th>
                  <th className="py-3 px-4 sm:px-6">Plan</th>
                  <th className="py-3 px-4 sm:px-6">Coupon</th>
                  <th className="py-3 px-4 sm:px-6 text-right">Amount Paid</th>
                  <th className="py-3 px-4 sm:px-6 text-center">Status</th>
                  <th className="py-3 px-4 sm:px-6 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FDE68A]">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#FFFBEB]/60">
                    <td className="py-3 px-4 sm:px-6">
                      <p className="font-mono-num font-semibold text-[#29150B]">
                        {order.receiptNumber || order.id.slice(0, 10)}
                      </p>
                      <p className="text-[11px] text-[#5C3A28]">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                    </td>
                    <td className="py-3 px-4 sm:px-6 font-semibold text-[#29150B]">
                      {order.planName}
                    </td>
                    <td className="py-3 px-4 sm:px-6 font-mono-num text-[#7C2D12]">
                      {order.couponCode || '—'}
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-right font-mono-num font-bold text-[#29150B]">
                      ₹{order.finalAmount}
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 rounded border text-[11px] font-semibold capitalize ${getOrderStatusStyle(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-right">
                      <button
                        type="button"
                        onClick={() => setReceiptOrder(order)}
                        className="px-3 py-1.5 rounded-lg bg-[#FFFBEB] border border-[#FED7AA] hover:border-[#C2410C] text-[#7C2D12] font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Creator Commission Earnings (Visible if user has creator commissions) */}
      {creatorCommissions.length > 0 && (
        <div className="bg-white border border-[#FED7AA] rounded-2xl overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-[#FED7AA] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              <div>
                <h3 className="text-base font-bold text-[#29150B]">Creator Promo Commissions (15%)</h3>
                <p className="text-xs text-[#7C2D12]/80">
                  Commissions earned from paid plan purchases using your creator promo code
                </p>
              </div>
            </div>
            <span className="text-xs font-mono-num font-bold text-[#15803D]">
              ₹
              {creatorCommissions
                .filter((c) => c.status !== 'void')
                .reduce((acc, c) => acc + c.commissionAmount, 0)}{' '}
              Active
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FFFBEB] border-b border-[#FED7AA] text-[#7C2D12]">
                  <th className="py-3 px-4 sm:px-6">Date</th>
                  <th className="py-3 px-4 sm:px-6">Promo Code</th>
                  <th className="py-3 px-4 sm:px-6 text-right">Order Amount</th>
                  <th className="py-3 px-4 sm:px-6 text-right">15% Commission</th>
                  <th className="py-3 px-4 sm:px-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FDE68A]">
                {creatorCommissions.map((comm) => (
                  <tr key={comm.id} className="hover:bg-[#FFFBEB]/60">
                    <td className="py-3 px-4 sm:px-6 font-mono-num text-[#5C3A28]">
                      {new Date(comm.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-3 px-4 sm:px-6 font-mono-num font-bold text-[#C2410C]">
                      {comm.couponCode}
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-right font-mono-num">
                      ₹{comm.orderAmount}
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-right font-mono-num font-bold text-[#15803D]">
                      ₹{comm.commissionAmount}
                    </td>
                    <td className="py-3 px-4 sm:px-6 text-right capitalize font-semibold">
                      <span
                        className={`px-2 py-0.5 rounded border text-[11px] ${
                          comm.status === 'paid'
                            ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                            : comm.status === 'void'
                              ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                              : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                        }`}
                      >
                        {comm.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Printable Receipt Modal */}
      {receiptOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#29150B]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Payment receipt"
          onClick={() => setReceiptOrder(null)}
        >
          <div
            className="bg-white border border-[#FED7AA] rounded-2xl max-w-md w-full shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#FFFBEB] border-b border-[#FED7AA] flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#C2410C]">{siteSettings.siteName} Payment Receipt</p>
                <p className="text-sm font-bold font-mono-num text-[#29150B]">
                  {receiptOrder.receiptNumber || receiptOrder.id.slice(0, 12)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                className="p-2 rounded-lg border border-[#FED7AA] bg-white text-[#7C2D12] cursor-pointer"
                aria-label="Close receipt"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[#7C2D12]/80">Aspirant</span>
                <span className="font-semibold text-[#29150B]">{receiptOrder.userName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7C2D12]/80">Email</span>
                <span className="text-[#29150B]">{receiptOrder.userEmail}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7C2D12]/80">Plan</span>
                <span className="font-bold text-[#29150B]">{receiptOrder.planName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7C2D12]/80">Status</span>
                <span className="font-bold uppercase text-[#C2410C]">{receiptOrder.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7C2D12]/80">Date</span>
                <span className="font-mono-num">
                  {new Date(receiptOrder.paidAt || receiptOrder.createdAt).toLocaleString('en-IN')}
                </span>
              </div>
              {receiptOrder.razorpayPaymentId && (
                <div className="flex justify-between">
                  <span className="text-[#7C2D12]/80">Payment ID</span>
                  <span className="font-mono-num text-[#29150B]">{receiptOrder.razorpayPaymentId}</span>
                </div>
              )}

              <div className="border-t border-b border-[#FDE68A] py-3 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#5C3A28]">Original Price</span>
                  <span className="font-mono-num">₹{receiptOrder.originalAmount}</span>
                </div>
                <div className="flex justify-between text-[#15803D]">
                  <span>Coupon Discount ({receiptOrder.couponCode || 'None'})</span>
                  <span className="font-mono-num">-₹{receiptOrder.discountAmount}</span>
                </div>
                <div className="flex justify-between text-[#15803D]">
                  <span>Wallet Applied</span>
                  <span className="font-mono-num">-₹{receiptOrder.walletApplied}</span>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-[#FDE68A] text-sm font-bold text-[#29150B]">
                  <span>Total Paid</span>
                  <span className="font-mono-num text-[#C2410C]">₹{receiptOrder.finalAmount}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 min-h-[40px] px-4 py-2 bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold rounded-xl inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReceiptOrder(null)}
                  className="min-h-[40px] px-4 py-2 bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12] font-semibold rounded-xl cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
