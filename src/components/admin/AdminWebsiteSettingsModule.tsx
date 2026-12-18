import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Globe,
  Image as ImageIcon,
  Layout,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  RotateCcw,
  Save,
  Share2,
  Sparkles,
  Upload,
} from 'lucide-react';
import { SiteSettings } from '../../types';
import { DEFAULT_SITE_SETTINGS } from '../../data/mockData';
import { BrandLogoMark, sanitizeBrandUrl } from '../ui/JharokhaMotif';

type SettingsTabId = 'brand' | 'contact' | 'social' | 'hero-footer';

interface AdminWebsiteSettingsModuleProps {
  siteSettings: SiteSettings;
  onSaveSiteSettings: (next: SiteSettings) => void;
  onResetSiteSettings: () => void;
  onOpenLivePreview: (target: 'guest' | 'student') => void;
  onNotify: (msg: string) => void;
}

const MAX_LOGO_BYTES = 1024 * 1024; // 1 MB safe localStorage cap

export const AdminWebsiteSettingsModule: React.FC<AdminWebsiteSettingsModuleProps> = ({
  siteSettings,
  onSaveSiteSettings,
  onResetSiteSettings,
  onOpenLivePreview,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<SettingsTabId>('brand');
  const [draft, setDraft] = useState<SiteSettings>(siteSettings);
  const [uploadError, setUploadError] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setDraft(siteSettings);
  }, [siteSettings]);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(siteSettings);

  const updateField = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setConfirmReset(false);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please upload a valid image file (PNG, JPG, SVG, WebP, or ICO).');
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setUploadError('Logo file must be under 1 MB so it persists cleanly.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        setUploadError('Could not read the selected image file.');
        return;
      }
      updateField('logoUrl', result);
    };
    reader.onerror = () => {
      setUploadError('Error reading logo file. Try another image or paste an image URL.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned: SiteSettings = {
      ...draft,
      siteName: draft.siteName.trim() || DEFAULT_SITE_SETTINGS.siteName,
      tagline: draft.tagline.trim() || DEFAULT_SITE_SETTINGS.tagline,
      heroHeadline: draft.heroHeadline.trim() || DEFAULT_SITE_SETTINGS.heroHeadline,
      heroSubheadline: draft.heroSubheadline.trim() || DEFAULT_SITE_SETTINGS.heroSubheadline,
      supportEmail: draft.supportEmail.trim() || DEFAULT_SITE_SETTINGS.supportEmail,
      supportPhone: draft.supportPhone.trim(),
      whatsappNumber: draft.whatsappNumber.trim(),
      officeAddress: draft.officeAddress.trim() || DEFAULT_SITE_SETTINGS.officeAddress,
      logoUrl: sanitizeBrandUrl(draft.logoUrl, true),
      faviconUrl: sanitizeBrandUrl(draft.faviconUrl, true),
      telegramUrl: sanitizeBrandUrl(draft.telegramUrl, false),
      youtubeUrl: sanitizeBrandUrl(draft.youtubeUrl, false),
      instagramUrl: sanitizeBrandUrl(draft.instagramUrl, false),
      socialXUrl: sanitizeBrandUrl(draft.socialXUrl, false),
      footerAbout: draft.footerAbout.trim() || DEFAULT_SITE_SETTINGS.footerAbout,
      copyrightText: draft.copyrightText.trim() || DEFAULT_SITE_SETTINGS.copyrightText,
      privacyPolicyUrl: sanitizeBrandUrl(draft.privacyPolicyUrl, false) || '#privacy-policy',
      termsUrl: sanitizeBrandUrl(draft.termsUrl, false) || '#terms-and-conditions',
      refundPolicyUrl: sanitizeBrandUrl(draft.refundPolicyUrl, false) || '#refund-policy',
    };
    setDraft(cleaned);
    onSaveSiteSettings(cleaned);
    onNotify('Website Settings saved and applied across Navbar, Hero, Footer, and Student Portal.');
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setConfirmReset(false);
    setUploadError('');
    setDraft(DEFAULT_SITE_SETTINGS);
    onResetSiteSettings();
    onNotify('Website Settings reset to MaruLakshya defaults.');
  };

  const tabs: {
    id: SettingsTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'brand', label: 'Brand & Logo', icon: Palette },
    { id: 'contact', label: 'Contact & Address', icon: Phone },
    { id: 'social', label: 'Social Links', icon: Share2 },
    { id: 'hero-footer', label: 'Hero & Footer', icon: Layout },
  ];

  const activeSocialCount = [
    draft.telegramUrl,
    draft.youtubeUrl,
    draft.instagramUrl,
    draft.socialXUrl,
  ].filter((u) => Boolean(sanitizeBrandUrl(u, false))).length;

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Action & Live Brand Preview Banner */}
      <div className="bg-white border border-[#FED7AA] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <BrandLogoMark
              logoUrl={draft.logoUrl}
              siteName={draft.siteName}
              className="w-12 h-12"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-[#29150B] truncate">
                  {draft.siteName || 'MaruLakshya'}
                </h2>
                {isDirty ? (
                  <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-[#FEF3C7] text-[#B45309] border border-[#F59E0B]/40">
                    Unsaved Changes
                  </span>
                ) : (
                  <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-[#DCFCE7] text-[#15803D] border border-[#16A34A]/30 inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Live Synced</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-[#7C2D12]/80 truncate mt-0.5">
                {draft.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenLivePreview('guest')}
              className="px-3.5 py-2 text-xs font-semibold border border-[#FED7AA] bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#7C2D12] rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#C2410C]" />
              <span>Preview Live</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                confirmReset
                  ? 'border-[#DC2626] bg-[#FEF2F2] text-[#B91C1C]'
                  : 'border-[#FED7AA] bg-white hover:bg-[#FFFBEB] text-[#7C2D12]'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{confirmReset ? 'Click Again to Confirm Reset' : 'Reset to Default'}</span>
            </button>

            <button
              type="submit"
              className="px-4 py-2 text-xs font-bold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save All Settings</span>
            </button>
          </div>
        </div>

        {/* 4 Section Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#FDE68A]">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#7C2D12] text-white'
                    : 'bg-[#FFFBEB] border border-[#FED7AA] text-[#7C2D12] hover:border-[#C2410C]'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: BRAND & LOGO */}
      {activeTab === 'brand' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-5">
            <div>
              <h3 className="text-base font-bold text-[#29150B]">Brand Identity</h3>
              <p className="text-xs text-[#7C2D12]/80">
                Updates browser title, navigation bars, student portal, and authentication modals immediately after saving.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="ws-site-name" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                  Website Name
                </label>
                <input
                  id="ws-site-name"
                  type="text"
                  value={draft.siteName}
                  onChange={(e) => updateField('siteName', e.target.value)}
                  placeholder="MaruLakshya"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                />
              </div>

              <div>
                <label htmlFor="ws-tagline" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                  Brand Tagline
                </label>
                <input
                  id="ws-tagline"
                  type="text"
                  value={draft.tagline}
                  onChange={(e) => updateField('tagline', e.target.value)}
                  placeholder="Rajasthan ke Har Sarkari Exam ki Taiyari, Ek Hi Jagah"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                />
              </div>

              <div>
                <label htmlFor="ws-favicon-url" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                  Favicon URL (Optional)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="ws-favicon-url"
                    type="text"
                    value={draft.faviconUrl}
                    onChange={(e) => updateField('faviconUrl', e.target.value)}
                    placeholder="https://example.com/favicon.png (optional)"
                    className="flex-1 px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                  />
                  {draft.faviconUrl && (
                    <button
                      type="button"
                      onClick={() => updateField('faviconUrl', '')}
                      className="px-3 py-2.5 text-xs font-semibold border border-[#FED7AA] rounded-xl text-[#7C2D12] hover:bg-[#FFFBEB] cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-[#7C2D12]/70 mt-1">
                  If left blank, your uploaded custom logo (when set) will also serve as the browser tab icon.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-5">
            <div>
              <h3 className="text-base font-bold text-[#29150B]">Website Logo</h3>
              <p className="text-xs text-[#7C2D12]/80">
                Upload a custom PNG/SVG/JPG logo or paste an image URL, or keep the Royal Rajasthan Jharokha icon.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <BrandLogoMark
                  logoUrl={draft.logoUrl}
                  siteName={draft.siteName}
                  className="w-12 h-12"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#29150B]">Live Logo Preview</p>
                  <p className="text-[11px] text-[#7C2D12]/80 truncate">
                    {draft.logoUrl ? 'Custom image logo active' : 'Built-in Royal Jharokha Icon'}
                  </p>
                </div>
              </div>

              {draft.logoUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setUploadError('');
                    updateField('logoUrl', '');
                  }}
                  className="px-2.5 py-1.5 text-[11px] font-semibold bg-white border border-[#FED7AA] hover:border-[#C2410C] text-[#7C2D12] rounded-lg shrink-0 cursor-pointer"
                >
                  Revert to Icon
                </button>
              )}
            </div>

            <div className="space-y-3">
              <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-[#FED7AA] hover:border-[#C2410C] bg-[#FFFBEB]/60 text-xs font-semibold text-[#7C2D12] cursor-pointer transition-colors">
                <Upload className="w-4 h-4 text-[#C2410C]" />
                <span>Upload Logo Image (PNG, JPG, SVG, WebP · max 1 MB)</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml,image/x-icon"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>

              <div>
                <label htmlFor="ws-logo-url" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                  Or Paste Direct Logo Image URL
                </label>
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-[#C2410C] shrink-0" />
                  <input
                    id="ws-logo-url"
                    type="text"
                    value={draft.logoUrl.startsWith('data:') ? '' : draft.logoUrl}
                    onChange={(e) => {
                      setUploadError('');
                      updateField('logoUrl', e.target.value);
                    }}
                    placeholder={
                      draft.logoUrl.startsWith('data:')
                        ? 'Uploaded image stored (paste URL here to replace)'
                        : 'https://example.com/logo.png'
                    }
                    className="flex-1 px-3 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                  />
                </div>
              </div>

              {uploadError && (
                <p className="text-xs font-medium text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                  {uploadError}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CONTACT & ADDRESS */}
      {activeTab === 'contact' && (
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="text-base font-bold text-[#29150B]">Contact Details &amp; Office Address</h3>
            <p className="text-xs text-[#7C2D12]/80">
              Displayed in the website Contact &amp; Support footer with clickable email, telephone, and WhatsApp links.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="ws-email" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Official Support Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#C2410C] absolute left-3 top-3" />
                <input
                  id="ws-email"
                  type="email"
                  value={draft.supportEmail}
                  onChange={(e) => updateField('supportEmail', e.target.value)}
                  placeholder="support@marulakshya.in"
                  className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ws-phone" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Official Phone / Helpline Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#C2410C] absolute left-3 top-3" />
                <input
                  id="ws-phone"
                  type="text"
                  value={draft.supportPhone}
                  onChange={(e) => updateField('supportPhone', e.target.value)}
                  placeholder="+91 141-XXXX-XXX"
                  className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ws-whatsapp" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                WhatsApp Number
              </label>
              <div className="relative">
                <MessageCircle className="w-4 h-4 text-[#C2410C] absolute left-3 top-3" />
                <input
                  id="ws-whatsapp"
                  type="text"
                  value={draft.whatsappNumber}
                  onChange={(e) => updateField('whatsappNumber', e.target.value)}
                  placeholder="+91 9XXXXXXXXX"
                  className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="ws-address" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
              Office Address (Full Address, City, State, PIN Code)
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#C2410C] absolute left-3 top-3" />
              <textarea
                id="ws-address"
                rows={3}
                value={draft.officeAddress}
                onChange={(e) => updateField('officeAddress', e.target.value)}
                placeholder="Plot/Building, Street, Gopalpura Bypass, Jaipur, Rajasthan - 302018"
                className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SOCIAL LINKS */}
      {activeTab === 'social' && (
        <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[#29150B]">Social Media &amp; Community Links</h3>
              <p className="text-xs text-[#7C2D12]/80">
                Add full https:// URLs for your official channels. Empty fields stay hidden from the public footer.
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-xs font-semibold text-[#7C2D12] tabular-nums">
              {activeSocialCount} / 4 Channels Linked
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ws-telegram" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Telegram Channel URL
              </label>
              <input
                id="ws-telegram"
                type="url"
                value={draft.telegramUrl}
                onChange={(e) => updateField('telegramUrl', e.target.value)}
                placeholder="https://t.me/marulakshya"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div>
              <label htmlFor="ws-youtube" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                YouTube Channel URL
              </label>
              <input
                id="ws-youtube"
                type="url"
                value={draft.youtubeUrl}
                onChange={(e) => updateField('youtubeUrl', e.target.value)}
                placeholder="https://youtube.com/@marulakshya"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div>
              <label htmlFor="ws-instagram" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Instagram URL
              </label>
              <input
                id="ws-instagram"
                type="url"
                value={draft.instagramUrl}
                onChange={(e) => updateField('instagramUrl', e.target.value)}
                placeholder="https://instagram.com/marulakshya"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div>
              <label htmlFor="ws-socialx" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Facebook / X (Twitter) URL
              </label>
              <input
                id="ws-socialx"
                type="url"
                value={draft.socialXUrl}
                onChange={(e) => updateField('socialXUrl', e.target.value)}
                placeholder="https://x.com/marulakshya"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: HERO & FOOTER */}
      {activeTab === 'hero-footer' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C2410C]" />
              <h3 className="text-base font-bold text-[#29150B]">Hero Section Copy</h3>
            </div>

            <div>
              <label htmlFor="ws-hero-headline" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Hero Section Headline
              </label>
              <input
                id="ws-hero-headline"
                type="text"
                value={draft.heroHeadline}
                onChange={(e) => updateField('heroHeadline', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div>
              <label htmlFor="ws-hero-subheadline" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Hero Section Sub-headline
              </label>
              <textarea
                id="ws-hero-subheadline"
                rows={3}
                value={draft.heroSubheadline}
                onChange={(e) => updateField('heroSubheadline', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>
          </div>

          <div className="bg-white border border-[#FED7AA] rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#C2410C]" />
              <h3 className="text-base font-bold text-[#29150B]">Footer &amp; Legal Info</h3>
            </div>

            <div>
              <label htmlFor="ws-footer-about" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Short &ldquo;About Us&rdquo; Description for Footer
              </label>
              <textarea
                id="ws-footer-about"
                rows={2}
                value={draft.footerAbout}
                onChange={(e) => updateField('footerAbout', e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div>
              <label htmlFor="ws-copyright" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                Copyright Text
              </label>
              <input
                id="ws-copyright"
                type="text"
                value={draft.copyrightText}
                onChange={(e) => updateField('copyrightText', e.target.value)}
                placeholder="© 2026 MaruLakshya. All rights reserved."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#FDE68A]">
              <div>
                <label htmlFor="ws-privacy" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                  Privacy Policy URL
                </label>
                <input
                  id="ws-privacy"
                  type="text"
                  value={draft.privacyPolicyUrl}
                  onChange={(e) => updateField('privacyPolicyUrl', e.target.value)}
                  placeholder="https://... or #privacy-policy"
                  className="w-full px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                />
              </div>

              <div>
                <label htmlFor="ws-terms" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                  Terms &amp; Conditions URL
                </label>
                <input
                  id="ws-terms"
                  type="text"
                  value={draft.termsUrl}
                  onChange={(e) => updateField('termsUrl', e.target.value)}
                  placeholder="https://... or #terms-and-conditions"
                  className="w-full px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                />
              </div>

              <div>
                <label htmlFor="ws-refund" className="block text-xs font-semibold text-[#7C2D12] mb-1.5">
                  Refund Policy URL
                </label>
                <input
                  id="ws-refund"
                  type="text"
                  value={draft.refundPolicyUrl}
                  onChange={(e) => updateField('refundPolicyUrl', e.target.value)}
                  placeholder="https://... or #refund-policy"
                  className="w-full px-3.5 py-2 text-xs bg-[#FFFBEB] border border-[#FED7AA] rounded-xl focus:outline-none focus:border-[#C2410C]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sticky-feeling Save Bar */}
      <div className="bg-white border border-[#FED7AA] rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#7C2D12]/80">
          All settings are saved locally and applied immediately across Guest Home, Student Portal, Modals, and Live Preview.
        </p>
        <button
          type="submit"
          className="px-5 py-2 text-xs font-bold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save All Settings</span>
        </button>
      </div>
    </form>
  );
};
