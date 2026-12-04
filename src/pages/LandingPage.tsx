import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  FileText,
  Globe,
  HelpCircle,
  LineChart,
  Mail,
  Menu,
  MessageCircle,
  Printer,
  Smartphone,
  Users,
  UsersRound,
  Wallet,
  X,
} from 'lucide-react';
import {
  BillingPeriod,
  BiText,
  CHALLENGES,
  COMPARISON_ROWS,
  CORE_FEATURES,
  FAQS,
  HERO_BOTTOM_STRIP,
  Lang,
  LOGIN_URL,
  LOGO_URL,
  NAV_LINKS,
  ONBOARDING_STEPS,
  PRICING_TIERS,
  PRIVACY_PDF,
  REGISTER_URL,
  SCREENSHOTS,
  ScreenshotItem,
  SUBSCRIPTION_URL,
  UPCOMING_FEATURES,
  WHATSAPP_URL,
} from '../data/landingContent';

const BAR_DATA: Array<{ bn: string; en: string; height: number; highlight?: boolean }> = [
  { bn: 'শনি', en: 'Sat', height: 48 },
  { bn: 'রবি', en: 'Sun', height: 66 },
  { bn: 'সোম', en: 'Mon', height: 58 },
  { bn: 'মঙ্গল', en: 'Tue', height: 82 },
  { bn: 'বুধ', en: 'Wed', height: 72 },
  { bn: 'বৃহঃ', en: 'Thu', height: 95, highlight: true },
  { bn: 'শুক্র', en: 'Fri', height: 62 },
];

export const LandingPage: React.FC = () => {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('12m');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [activeShot, setActiveShot] = useState<ScreenshotItem | null>(null);
  const [policyOpen, setPolicyOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const t = (item: BiText) => item[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.classList.toggle('en', lang === 'en');
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setActiveShot(null);
        setPolicyOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const locked = mobileMenuOpen || Boolean(activeShot) || policyOpen;
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, activeShot, policyOpen]);

  const activePricing =
    PRICING_TIERS.find((tier) => tier.period === billingPeriod) ?? PRICING_TIERS[3];

  const renderChallengeIcon = (icon: 'book' | 'wallet' | 'calendar') => {
    if (icon === 'book') return <BookOpen className="w-5 h-5" />;
    if (icon === 'wallet') return <Wallet className="w-5 h-5" />;
    return <Calendar className="w-5 h-5" />;
  };

  const renderFeatureIcon = (
    icon: 'users' | 'wallet' | 'file' | 'chart' | 'usersRound' | 'globe'
  ) => {
    switch (icon) {
      case 'users':
        return <Users className="w-5 h-5" />;
      case 'wallet':
        return <Wallet className="w-5 h-5" />;
      case 'file':
        return <FileText className="w-5 h-5" />;
      case 'chart':
        return <LineChart className="w-5 h-5" />;
      case 'usersRound':
        return <UsersRound className="w-5 h-5" />;
      case 'globe':
        return <Globe className="w-5 h-5" />;
    }
  };

  const renderStripIcon = (icon: 'globe' | 'smartphone' | 'building' | 'file') => {
    switch (icon) {
      case 'globe':
        return <Globe className="w-4 h-4 text-[#1D6FE8] shrink-0" />;
      case 'smartphone':
        return <Smartphone className="w-4 h-4 text-[#1D6FE8] shrink-0" />;
      case 'building':
        return <Building2 className="w-4 h-4 text-[#1D6FE8] shrink-0" />;
      case 'file':
        return <FileText className="w-4 h-4 text-[#1D6FE8] shrink-0" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* ===================================================================
          1. FLOATING PILL NAVBAR
         =================================================================== */}
      <header className="sticky top-3 z-40 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto rounded-full bg-white/95 border border-white shadow-[0_8px_30px_rgba(15,42,74,0.06)] px-3.5 sm:px-5 py-2 flex items-center justify-between gap-2.5">
          {/* Brand */}
          <a
            href="#"
            className="flex items-center gap-2 shrink-0 min-w-0"
            aria-label="PhysioCare Management System"
          >
            {!logoError ? (
              <img
                src={LOGO_URL}
                alt="PCMS Logo"
                width={54}
                height={36}
                decoding="async"
                onError={() => setLogoError(true)}
                className="h-9 w-auto object-contain rounded-lg"
              />
            ) : (
              <span className="w-9 h-9 rounded-full bg-[#0F2A4A] text-white grid place-items-center font-extrabold text-sm">
                P
              </span>
            )}
            <div className="leading-tight hidden sm:block">
              <div className="text-sm font-extrabold text-[#0F2A4A] tracking-tight">
                PhysioCare
              </div>
              <div className="text-[11px] font-medium text-[#64748B] hidden xl:block">
                {lang === 'bn' ? 'ফিজিওথেরাপি সফটওয়্যার' : 'Physiotherapy Software'}
              </div>
            </div>
          </a>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs xl:text-sm font-semibold text-[#172B45] hover:text-[#1D6FE8] transition-colors whitespace-nowrap"
              >
                {t(link.label)}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="inline-flex items-center p-0.5 rounded-full bg-[#EAF3FC] border border-[#D7E6F7]"
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#0F2A4A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F2A4A]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-white text-[#0F2A4A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F2A4A]'
                }`}
              >
                বাং
              </button>
            </div>

            {/* Near by Clinic (Coming soon) */}
            <div
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#F6FAFF] border border-[#DFEAF7] text-xs font-semibold text-[#64748B] whitespace-nowrap"
              aria-disabled="true"
            >
              <span className="text-[#0F2A4A]">Near by Clinic</span>
              <span className="text-[10px] font-bold text-[#1D6FE8] bg-[#EAF3FC] px-1.5 py-0.5 rounded-full">
                Coming soon
              </span>
            </div>

            {/* Order your website (Coming soon) + ? hover tooltip */}
            <div className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F6FAFF] border border-[#DFEAF7] text-xs font-semibold text-[#64748B] whitespace-nowrap">
              <span className="text-[#0F2A4A]">Order your website</span>
              <span className="text-[10px] font-bold text-[#1D6FE8] bg-[#EAF3FC] px-1.5 py-0.5 rounded-full">
                Coming soon
              </span>
              <div className="relative group inline-flex items-center">
                <button
                  type="button"
                  aria-label="আপনার ক্লিনিক জন্য ওয়েব সাইট বানান"
                  title="আপনার ক্লিনিক জন্য ওয়েব সাইট বানান"
                  className="text-[#1D6FE8] hover:text-[#0F2A4A] focus:outline-none grid place-items-center cursor-help"
                >
                  <HelpCircle className="w-4 h-4" />
                </button>
                <div
                  role="tooltip"
                  className="pointer-events-none opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-150 absolute right-0 top-full mt-2.5 z-50 w-max max-w-[240px] rounded-xl bg-[#0F2A4A] text-white text-xs font-semibold px-3 py-2 shadow-[0_12px_28px_rgba(15,42,74,0.28)] whitespace-normal text-center"
                >
                  আপনার ক্লিনিক জন্য ওয়েব সাইট বানান
                </div>
              </div>
            </div>

            <a
              href={LOGIN_URL}
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full border border-[#DFEAF7] bg-white hover:bg-[#EAF3FC] text-xs xl:text-sm font-bold text-[#0F2A4A] transition-colors whitespace-nowrap"
            >
              Login
            </a>

            <a
              href={REGISTER_URL}
              className="inline-flex items-center px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#0F2A4A] hover:bg-[#173B60] text-white text-xs xl:text-sm font-bold shadow-[0_6px_16px_rgba(15,42,74,0.18)] transition-colors whitespace-nowrap"
            >
              Signup
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden w-9 h-9 rounded-full bg-[#EAF3FC] text-[#0F2A4A] grid place-items-center cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="xl:hidden max-w-7xl mx-auto mt-2 rounded-3xl bg-white/96 border border-[#DFEAF7] shadow-xl p-4 flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="lg:hidden px-4 py-2.5 rounded-2xl text-sm font-semibold text-[#172B45] hover:bg-[#EAF3FC] hover:text-[#1D6FE8]"
              >
                {t(link.label)}
              </a>
            ))}

            <div className="px-4 py-2.5 rounded-2xl bg-[#F6FAFF] border border-[#E3EEF9] flex items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-[#0F2A4A]">Near by Clinic</span>
              <span className="text-xs font-bold text-[#1D6FE8] bg-[#EAF3FC] px-2.5 py-0.5 rounded-full">
                Coming soon
              </span>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-[#F6FAFF] border border-[#E3EEF9] flex items-center justify-between gap-2 text-sm">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-[#0F2A4A]">Order your website</span>
                <div className="relative group inline-flex items-center">
                  <button
                    type="button"
                    aria-label="আপনার ক্লিনিক জন্য ওয়েব সাইট বানান"
                    title="আপনার ক্লিনিক জন্য ওয়েব সাইট বানান"
                    className="text-[#1D6FE8] grid place-items-center cursor-help"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                  <div
                    role="tooltip"
                    className="pointer-events-none opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity duration-150 absolute left-0 top-full mt-2 z-50 w-max max-w-[220px] rounded-xl bg-[#0F2A4A] text-white text-xs font-semibold px-3 py-2 shadow-lg whitespace-normal"
                  >
                    আপনার ক্লিনিক জন্য ওয়েব সাইট বানান
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-[#1D6FE8] bg-[#EAF3FC] px-2.5 py-0.5 rounded-full">
                Coming soon
              </span>
            </div>

            <div className="pt-2 mt-1 border-t border-[#DFEAF7] flex items-center gap-2">
              <a
                href={LOGIN_URL}
                className="flex-1 text-center px-4 py-2.5 rounded-2xl border border-[#DFEAF7] text-sm font-bold text-[#0F2A4A]"
              >
                Login
              </a>
              <a
                href={REGISTER_URL}
                className="flex-1 text-center px-4 py-2.5 rounded-2xl bg-[#0F2A4A] text-sm font-bold text-white"
              >
                Signup
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* =================================================================
            2. HERO SECTION (2-Column + Static Dashboard Mockup + Bottom Strip)
           ================================================================= */}
        <section className="relative overflow-hidden -mt-[68px] pt-[98px] sm:pt-[116px] pb-14">
          {/* Animated crystal-clear anatomy image behind top header & hero */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <img
              src="/assets/aistudio/gen_3799b52386_1f3a5103fec8d4a0_e361e019.png"
              alt=""
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-[58%_22%] opacity-70 sm:opacity-75 contrast-[1.06] saturate-[1.08] pcms-hero-bg-motion select-none"
            />
            <div className="absolute inset-y-0 -left-1/3 w-1/2 pcms-hero-shimmer" />
            <div className="absolute inset-0 pcms-hero-overlay-x" />
            <div className="absolute inset-0 pcms-hero-overlay-y" />
          </div>

          {/* Subtle square grid */}
          <div className="absolute inset-0 pcms-hero-grid pointer-events-none opacity-45" aria-hidden="true" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF3FC] border border-[#D4E6FA] text-xs font-bold text-[#0F2A4A]">
                  <span className="w-2 h-2 rounded-full bg-[#06B6D4]" aria-hidden="true" />
                  <span>
                    {lang === 'bn'
                      ? 'ফিজিওথেরাপি সেন্টারের জন্য'
                      : 'Made for physiotherapy centers'}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0F2A4A] leading-[1.18] tracking-tight">
                  {lang === 'bn' ? (
                    <>
                      আপনার ফিজিওথেরাপি সেন্টারের{' '}
                      <span className="relative inline-block text-[#1D6FE8]">
                        সব হিসাব
                        <svg
                          viewBox="0 0 180 14"
                          fill="none"
                          className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2 10C48 2 126 2 178 9"
                            stroke="#06B6D4"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>{' '}
                      এক জায়গায়
                    </>
                  ) : (
                    <>
                      Everything your physiotherapy center needs,{' '}
                      <span className="relative inline-block text-[#1D6FE8]">
                        in one place
                        <svg
                          viewBox="0 0 210 14"
                          fill="none"
                          className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2 10C58 2 148 2 208 9"
                            stroke="#06B6D4"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </>
                  )}
                </h1>

                <p className="text-base sm:text-lg text-[#64748B] max-w-xl leading-relaxed">
                  {lang === 'bn'
                    ? 'রোগী, সেশন, বকেয়া, প্রেসক্রিপশন ও রিপোর্ট—সহজ বাংলায় গুছিয়ে রাখুন। আপনার সেন্টারের দৈনন্দিন কাজ পরিচালনা করুন একটি সহজ ওয়েব অ্যাপ থেকে।'
                    : 'Keep track of patients, sessions, dues, prescriptions and reports in one simple place. Manage your center’s daily work through an easy web app.'}
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={REGISTER_URL}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-2xl bg-[#1D6FE8] hover:bg-[#155CC7] text-white font-bold text-sm sm:text-base shadow-[0_10px_26px_rgba(29,111,232,0.28)] transition-colors whitespace-nowrap"
                  >
                    <span>{lang === 'bn' ? 'ফ্রি ডেমো দেখুন' : 'See free demo'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-2xl bg-white hover:bg-[#EAF3FC] text-[#0F2A4A] font-bold text-sm sm:text-base border border-[#DFEAF7] shadow-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#19B7A5]" />
                    <span>
                      {lang === 'bn' ? 'হোয়াটসঅ্যাপে কথা বলুন' : 'Chat on WhatsApp'}
                    </span>
                  </a>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 border border-[#DFEAF7] text-xs sm:text-sm font-bold text-[#0F2A4A]">
                  <Check className="w-4 h-4 text-[#19B7A5] shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? '৫ দিনের ফ্রি ট্রায়াল দিয়ে শুরু করুন'
                      : 'Start with a 5-day free trial'}
                  </span>
                </div>
              </div>

              {/* Right Column: Glossy Frosted Dashboard UI Mockup */}
              <div className="lg:col-span-6 relative">
                <div className="relative lg:px-5 lg:py-4">
                  {/* Top-right corner glossy mini-card */}
                  <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/96 border border-white shadow-[0_12px_28px_rgba(15,42,74,0.1)] lg:absolute lg:-top-2 lg:right-0 z-20 mb-3 lg:mb-0">
                    <span className="w-8 h-8 rounded-xl bg-[#EAF3FC] text-[#1D6FE8] grid place-items-center shrink-0">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[11px] font-semibold text-[#64748B]">
                        {lang === 'bn' ? 'আজকের উপস্থিতি' : 'Today’s Attendance'}
                      </div>
                      <div className="text-xs font-extrabold text-[#0F2A4A] tabular-nums">
                        {lang === 'bn' ? '১৯ / ২৪ সেশন' : '19 / 24 sessions'}
                      </div>
                    </div>
                  </div>

                  {/* Subtle Stacked Rim */}
                  <div className="relative pb-2.5">
                    <div
                      className="absolute inset-x-3 bottom-0 top-6 rounded-[28px] bg-white/80 border border-white/95 shadow-[0_18px_40px_rgba(15,42,74,0.08)] pointer-events-none"
                      aria-hidden="true"
                    />

                    {/* Main Glossy Dashboard Shell */}
                    <div className="relative pcms-dash-shell rounded-[28px] overflow-hidden">
                      {/* Glossy Top App Header */}
                      <div className="px-5 py-3.5 bg-white/95 border-b border-[#E5EFFB] flex items-center justify-between gap-3 shadow-[0_4px_14px_rgba(15,42,74,0.04)]">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#38BDF8] via-[#1D8CF8] to-[#1D6FE8] text-white grid place-items-center shrink-0 shadow-[0_8px_18px_rgba(29,111,232,0.32),inset_0_1px_0_rgba(255,255,255,0.45)]">
                            <Activity className="w-5 h-5" />
                          </span>
                          <div className="leading-tight truncate">
                            <div className="text-sm font-extrabold text-[#0F2A4A] tracking-tight">
                              PhysioCare
                            </div>
                            <div className="text-[11px] font-semibold text-[#1D6FE8] truncate">
                              {lang === 'bn' ? 'ফিজিওথেরাপি সফটওয়্যার' : 'Physiotherapy Software'}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-[#CBD8E6]" />
                          <span className="w-2 h-2 rounded-full bg-[#CBD8E6]" />
                          <span className="w-2 h-2 rounded-full bg-[#6EE7B7]" />
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 space-y-3.5">
                        {/* Preview Header + Scheduled Pill */}
                        <div className="flex items-center justify-between gap-3 px-1">
                          <div>
                            <div className="text-[11px] font-semibold text-[#64748B]">
                              {lang === 'bn'
                                ? 'ডেমো ড্যাশবোর্ড · নমুনা তথ্য'
                                : 'Illustrative Preview · Sample Data'}
                            </div>
                            <div className="text-sm sm:text-base font-extrabold text-[#0F2A4A]">
                              {lang === 'bn' ? 'আজকের অ্যাপয়েন্টমেন্ট' : 'Today’s Appointments'}
                            </div>
                          </div>
                          <span className="px-3 py-1 rounded-full bg-[#DCEBFF] border border-white text-xs font-bold text-[#1D6FE8] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] tabular-nums shrink-0">
                            {lang === 'bn' ? '২৮টি নির্ধারিত' : '28 Scheduled'}
                          </span>
                        </div>

                        {/* 2 Glossy White KPI Cards */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="pcms-dash-glass rounded-2xl p-3.5 sm:p-4">
                            <div className="text-xs font-semibold text-[#64748B]">
                              {lang === 'bn' ? 'মোট রোগী' : 'Total Patients'}
                            </div>
                            <div className="text-xl sm:text-2xl font-extrabold text-[#0F2A4A] tabular-nums mt-1">
                              {lang === 'bn' ? '১,২৪৮' : '1,248'}
                            </div>
                            <div className="text-[11px] font-semibold text-[#64748B] mt-1">
                              {lang === 'bn' ? 'সক্রিয় প্রোফাইল (নমুনা)' : 'Active profiles (sample)'}
                            </div>
                          </div>

                          <div className="pcms-dash-glass rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between">
                            <div>
                              <div className="text-xs font-semibold text-[#64748B]">
                                {lang === 'bn' ? 'সম্পন্ন সেশন' : 'Completed Sessions'}
                              </div>
                              <div className="mt-1 flex items-baseline gap-1 tabular-nums">
                                <span className="text-xl sm:text-2xl font-extrabold text-[#0F2A4A]">
                                  {lang === 'bn' ? '১৯' : '19'}
                                </span>
                                <span className="text-xs font-bold text-[#64748B]">
                                  {lang === 'bn' ? '/ ২৪' : '/ 24'}
                                </span>
                              </div>
                            </div>
                            <div className="mt-2.5 h-2 rounded-full bg-[#E3EDF9] overflow-hidden">
                              <div className="h-full w-[79%] rounded-full bg-gradient-to-r from-[#06B6D4] via-[#1D8CF8] to-[#1D6FE8]" />
                            </div>
                          </div>
                        </div>

                        {/* Glossy White Revenue Chart Card */}
                        <div className="pcms-dash-glass rounded-2xl p-4">
                          <div className="flex items-baseline justify-between gap-2 mb-3">
                            <span className="text-xs font-semibold text-[#64748B]">
                              {lang === 'bn'
                                ? 'আয়ের সারসংক্ষেপ (ডেমো)'
                                : 'Revenue Overview (Sample)'}
                            </span>
                            <span className="text-xs font-extrabold text-[#0F2A4A] tabular-nums">
                              {lang === 'bn' ? '৳ ৭,৮০০ আজ' : '৳ 7,800 today'}
                            </span>
                          </div>
                          <div className="grid grid-cols-7 items-end gap-2 h-24 pt-1">
                            {BAR_DATA.map((bar) => (
                              <div
                                key={bar.en}
                                className="flex flex-col items-center justify-end gap-1.5 h-full"
                              >
                                <div
                                  className={`w-full max-w-[26px] rounded-lg ${
                                    bar.highlight
                                      ? 'bg-gradient-to-b from-[#22D3EE] via-[#1D8CF8] to-[#1652EB] shadow-[0_6px_16px_rgba(29,111,232,0.28)]'
                                      : 'bg-gradient-to-b from-[#B4CCFB] to-[#8EAFF6]'
                                  }`}
                                  style={{ height: `${bar.height}%` }}
                                />
                                <span className="text-[10px] font-semibold text-[#64748B]">
                                  {lang === 'bn' ? bar.bn : bar.en}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-3 pt-2.5 border-t border-[#EAF1FA] flex items-center justify-between text-xs">
                            <span className="font-medium text-[#64748B]">
                              {lang === 'bn' ? 'সাপ্তাহিক আয় (নমুনা)' : 'Weekly Revenue (Sample)'}
                            </span>
                            <span className="font-extrabold text-[#0F2A4A] tabular-nums">
                              {lang === 'bn' ? '৳ ৪২,৫০০' : '৳ 42,500'}
                            </span>
                          </div>
                        </div>

                        {/* Dark Navy Glossy Dues Alert Bar */}
                        <div className="px-4 py-3 rounded-2xl bg-gradient-to-r from-[#0B1E36] to-[#132E52] text-white flex items-center justify-between gap-3 shadow-[0_10px_24px_rgba(11,30,54,0.22),inset_0_1px_0_rgba(255,255,255,0.12)]">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-6 h-6 rounded-full bg-[#06B6D4] text-[#0B1E36] grid place-items-center shrink-0">
                              <AlertCircle className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-xs font-semibold text-slate-100 truncate">
                              {lang === 'bn' ? 'বকেয়া রোগী' : 'Patients with Dues'}
                            </span>
                          </div>
                          <span className="text-xs sm:text-sm font-extrabold text-white tabular-nums shrink-0">
                            {lang === 'bn' ? '৩ জন' : '3 patients'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom-left corner glossy mini-card */}
                  <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/96 border border-white shadow-[0_12px_28px_rgba(15,42,74,0.1)] lg:absolute lg:-bottom-1 lg:left-0 z-20 mt-3 lg:mt-0">
                    <span className="w-8 h-8 rounded-xl bg-[#E6FAF7] text-[#19B7A5] grid place-items-center shrink-0">
                      <Printer className="w-4 h-4" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[11px] font-semibold text-[#64748B]">
                        {lang === 'bn' ? 'প্রেসক্রিপশন' : 'Prescription'}
                      </div>
                      <div className="text-xs font-extrabold text-[#0F2A4A]">
                        {lang === 'bn' ? 'বাংলায় প্রিন্ট' : 'Print in Bangla'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Bottom Strip (4 Feature Pills) */}
            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {HERO_BOTTOM_STRIP.map((item) => (
                <div
                  key={item.label.en}
                  className="pcms-glossy-card flex items-center gap-2.5 px-4 py-3.5 rounded-2xl"
                >
                  {renderStripIcon(item.icon)}
                  <span className="text-xs sm:text-sm font-bold text-[#0F2A4A]">
                    {t(item.label)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            3. EVERYDAY CHALLENGES (3-Column Card Grid)
           ================================================================= */}
        <section className="py-16 sm:py-20 pcms-defer-section">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D6FE8]">
                {lang === 'bn' ? 'প্রতিদিনের ঝামেলা' : 'Everyday challenges'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
                {lang === 'bn'
                  ? 'সেন্টার চালাতে কি এসব সমস্যায় পড়েন?'
                  : 'Do these problems slow down your clinic?'}
              </h2>
              <p className="text-sm sm:text-base text-[#64748B]">
                {lang === 'bn'
                  ? 'কাগজে-কলমে হিসাব রাখতে গিয়ে গুরুত্বপূর্ণ তথ্য খুঁজে পাওয়া বা মিলিয়ে নেওয়া কঠিন হয়ে যায়।'
                  : 'Paper-based records can make it difficult to find, track and match important information.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {CHALLENGES.map((item) => (
                <article
                  key={item.title.en}
                  className="pcms-glossy-card rounded-3xl p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#EAF3FC] text-[#1D6FE8] grid place-items-center shrink-0">
                    {renderChallengeIcon(item.icon)}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#0F2A4A] mb-1.5">
                      {t(item.title)}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{t(item.desc)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            4. FEATURES (01-06 Numbered Cards + 2 Dashed Coming Soon Cards)
           ================================================================= */}
        <section id="features" className="relative py-16 sm:py-20 pcms-defer-section">
          <div
            className="absolute top-12 left-1/2 -translate-x-1/2 w-[520px] h-[280px] rounded-full pcms-ambient-blue pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D6FE8]">
                {lang === 'bn' ? 'যা যা পাবেন' : 'What’s included'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
                {lang === 'bn'
                  ? 'সেন্টারের কাজ গুছিয়ে রাখার দরকারি ফিচার'
                  : 'Useful tools to keep your center organized'}
              </h2>
              <p className="text-sm sm:text-base text-[#64748B]">
                {lang === 'bn'
                  ? 'দৈনন্দিন ব্যবস্থাপনার গুরুত্বপূর্ণ কাজগুলো এক জায়গায় পরিচালনা করুন।'
                  : 'Manage the essential day-to-day tasks of your center in one place.'}
              </p>
            </div>

            {/* 01-06 Core Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CORE_FEATURES.map((feat) => (
                <article key={feat.num} className="pcms-glossy-card rounded-3xl p-6 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-2xl bg-[#EAF3FC] text-[#1D6FE8] grid place-items-center">
                      {renderFeatureIcon(feat.icon)}
                    </span>
                    <span className="text-xs font-extrabold text-[#64748B] tabular-nums">
                      {feat.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0F2A4A]">{t(feat.title)}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{t(feat.desc)}</p>
                </article>
              ))}
            </div>

            {/* 2 Dashed-Border Coming Soon Cards */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              {UPCOMING_FEATURES.map((soon) => (
                <article
                  key={soon.title.en}
                  className="rounded-3xl p-6 border-2 border-dashed border-[#C7DAEF] bg-white/70 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#EAF3FC] text-[#0F2A4A] grid place-items-center shrink-0">
                    {soon.icon === 'mail' ? (
                      <Mail className="w-5 h-5" />
                    ) : (
                      <Clock className="w-5 h-5" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#1D6FE8]">
                      {lang === 'bn' ? 'শীঘ্রই আসছে' : 'Coming soon'}
                    </div>
                    <h3 className="text-base font-extrabold text-[#0F2A4A]">{t(soon.title)}</h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{t(soon.desc)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            5. HOW IT WORKS (Large White Glossy Container + 3 Connected Steps)
           ================================================================= */}
        <section id="how-it-works" className="py-16 sm:py-20 pcms-defer-section">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="pcms-glossy-card rounded-3xl p-7 sm:p-10">
              <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D6FE8]">
                  {lang === 'bn' ? 'শুরু করা সহজ' : 'Easy to get started'}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
                  {lang === 'bn' ? 'মাত্র ৩ ধাপে শুরু করুন' : 'Get started in 3 simple steps'}
                </h2>
              </div>

              <div className="relative">
                {/* Horizontal connector line on desktop */}
                <div
                  className="hidden md:block absolute top-6 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#06B6D4] via-[#1D6FE8] to-[#0F2A4A] opacity-30"
                  aria-hidden="true"
                />

                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
                  {ONBOARDING_STEPS.map((step) => (
                    <article
                      key={step.num}
                      className="rounded-2xl bg-[#F6FAFF] border border-[#E3EEF9] p-6 text-center md:text-left space-y-3"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#1D6FE8] text-white font-extrabold text-base grid place-items-center mx-auto md:mx-0 shadow-[0_8px_18px_rgba(29,111,232,0.25)] tabular-nums">
                        {step.num}
                      </div>
                      <h3 className="text-lg font-extrabold text-[#0F2A4A]">{t(step.title)}</h3>
                      <p className="text-sm text-[#64748B] leading-relaxed">{t(step.desc)}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            6. MULTI-CENTER CALLOUT QUOTE
           ================================================================= */}
        <section className="pb-4 pcms-defer-section">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-2xl bg-[#EAF3FC] border border-[#D4E6FA] px-6 py-4 text-center text-sm font-semibold text-[#0F2A4A]">
              {lang === 'bn'
                ? '“একাধিক ফিজিওথেরাপি সেন্টার পরিচালনা করেন? আপনার একাধিক সেন্টারের পরিচালনা নিয়ে আমাদের সাথে কথা বলুন”'
                : '“Managing more than one physiotherapy center? Talk to us about managing multiple centers.”'}
            </div>
          </div>
        </section>

        {/* =================================================================
            7. SOFTWARE SCREENSHOTS (Interactive Lightbox)
           ================================================================= */}
        <section className="py-16 sm:py-20 pcms-defer-section">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D6FE8]">
                {lang === 'bn' ? 'এক নজরে দেখুন' : 'Take a closer look'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
                {lang === 'bn' ? 'অ্যাপের কিছু স্ক্রিন' : 'A look inside the app'}
              </h2>
              <p className="text-sm sm:text-base text-[#64748B]">
                {lang === 'bn'
                  ? 'ড্যাশবোর্ড, রোগী ব্যবস্থাপনা, বিলিং ও প্রেসক্রিপশনের বাস্তব স্ক্রিন দেখুন। বড় করে দেখতে যেকোনো স্ক্রিনে ক্লিক করুন।'
                  : 'Explore real screens of the dashboard, patient management, billing, and prescriptions. Click any screen to enlarge.'}
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {SCREENSHOTS.map((shot) => (
                <div key={shot.src} className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveShot(shot)}
                    className="w-full text-left pcms-glossy-card rounded-2xl overflow-hidden cursor-zoom-in block"
                  >
                    <div className="px-3 py-2 bg-[#F8FBFF] border-b border-[#EAF1FA] flex items-center justify-between">
                      <div className="flex gap-1" aria-hidden="true">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CBD8E6]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CBD8E6]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CBD8E6]" />
                      </div>
                      <span className="text-[10px] font-semibold text-[#64748B]">
                        app.pcsm.workers.dev
                      </span>
                    </div>
                    <div className="bg-white">
                      <img
                        src={shot.src}
                        alt={t(shot.alt)}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block contrast-[1.03]"
                      />
                    </div>
                  </button>
                  <p className="text-center text-xs sm:text-sm font-bold text-[#0F2A4A]">
                    {t(shot.title)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            8. COMPARISON TABLE (2-Column Rounded Card)
           ================================================================= */}
        <section className="py-16 sm:py-20 pcms-defer-section">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-10 space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D6FE8]">
                {lang === 'bn' ? 'তুলনা' : 'Comparison'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
                {lang === 'bn' ? 'খাতার হিসাব বনাম PhysioCare' : 'Paper ledger vs PhysioCare'}
              </h2>
            </div>

            <div className="pcms-glossy-card rounded-3xl overflow-hidden">
              <div className="hidden sm:grid grid-cols-2 bg-[#F8FBFF] border-b border-[#E3EEF9]">
                <div className="px-6 py-4 text-sm font-extrabold text-[#64748B]">
                  {lang === 'bn' ? 'খাতা ও আলাদা হিসাব' : 'Paper and separate records'}
                </div>
                <div className="px-6 py-4 text-sm font-extrabold text-[#1D6FE8] bg-[#EAF3FC]/70 border-l border-[#E3EEF9]">
                  PhysioCare
                </div>
              </div>

              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.label.en}
                  className="grid grid-cols-1 sm:grid-cols-2 border-b last:border-b-0 border-[#E3EEF9]"
                >
                  <div className="px-6 py-4 space-y-1">
                    <div className="text-xs font-bold text-[#64748B]">{t(row.label)}</div>
                    <div className="flex items-start gap-2.5 text-sm text-[#64748B]">
                      <span
                        className="w-5 h-5 rounded-full bg-rose-50 text-rose-600 font-extrabold text-xs grid place-items-center shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        ✕
                      </span>
                      <span>{t(row.oldWay)}</span>
                    </div>
                  </div>
                  <div className="px-6 py-4 sm:border-l border-t sm:border-t-0 border-[#E3EEF9] bg-[#EAF3FC]/35 flex items-center">
                    <div className="flex items-start gap-2.5 text-sm font-bold text-[#0F2A4A]">
                      <span
                        className="w-5 h-5 rounded-full bg-[#EAF3FC] text-[#1D6FE8] font-extrabold text-xs grid place-items-center shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span>{t(row.newWay)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            9. PRICING (4 Duration Pill Tabs + Dark Navy Single & White Group Cards)
           ================================================================= */}
        <section id="pricing" className="relative py-16 sm:py-20 scroll-mt-24 pcms-defer-section">
          <div
            className="absolute top-24 left-1/2 -translate-x-1/2 w-[500px] h-[260px] rounded-full pcms-ambient-cyan pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-8 space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D6FE8]">
                {lang === 'bn' ? 'সহজ মূল্য পরিকল্পনা' : 'Simple pricing'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
                {lang === 'bn'
                  ? 'আপনার সেন্টারের জন্য উপযুক্ত প্ল্যান'
                  : 'A plan that fits your center'}
              </h2>
              <p className="text-sm sm:text-base text-[#64748B]">
                {lang === 'bn'
                  ? '১, ৩, ৬ বা ১২ মাসের প্ল্যান বেছে নিন। নতুন একক সেন্টারের জন্য ৫ দিনের ফ্রি ট্রায়াল।'
                  : 'Choose a 1, 3, 6 or 12-month plan. Includes a 5-day free trial for new single centers.'}
              </p>
            </div>

            {/* 4 Interactive Duration Tabs */}
            <div className="flex justify-center mb-8">
              <div
                className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-white border border-[#DFEAF7] shadow-sm"
                role="tablist"
                aria-label="Billing duration"
              >
                {PRICING_TIERS.map((tier) => {
                  const active = tier.period === billingPeriod;
                  return (
                    <button
                      key={tier.period}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setBillingPeriod(tier.period)}
                      className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0F2A4A] text-white shadow-sm'
                          : 'text-[#64748B] hover:text-[#0F2A4A]'
                      }`}
                    >
                      {t(tier.tabLabel)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2 Pricing Cards: Dark Navy Single Center + White Group Plan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {/* Dark Navy Single Center Card */}
              <article className="rounded-3xl bg-[#0F2A4A] text-white p-7 sm:p-8 shadow-[0_20px_48px_rgba(15,42,74,0.2)] flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-white">
                      {lang === 'bn' ? 'একক সেন্টার প্ল্যান' : 'Single Center Plan'}
                    </h3>
                    <span className="text-xs font-bold text-[#B8EEFF]">
                      {t(activePricing.single.badge)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300">
                    {lang === 'bn'
                      ? 'একটি ফিজিওথেরাপি সেন্টারের জন্য — ৫ দিনের ফ্রি ট্রায়ালসহ।'
                      : 'For one physiotherapy center — includes a 5-day free trial.'}
                  </p>
                  <div>
                    <div className="text-4xl font-extrabold text-white tabular-nums">
                      {t(activePricing.single.price)}
                    </div>
                    <div className="text-sm font-semibold text-[#B8EEFF] mt-1 tabular-nums">
                      {t(activePricing.single.effective)} · {t(activePricing.tabLabel)}
                    </div>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-200 pt-2 border-t border-white/10">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#19B7A5] shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'রোগী, সেশন, বিল ও বকেয়া ব্যবস্থাপনা'
                          : 'Patients, sessions, billing & dues'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#19B7A5] shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'বাংলা প্রেসক্রিপশন প্রিন্ট ও PDF রিপোর্ট'
                          : 'Bangla prescription print & PDF reports'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#19B7A5] shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'Owner, Doctor ও Receptionist আলাদা অনুমতি'
                          : 'Role-based permissions for full team'}
                      </span>
                    </li>
                  </ul>
                </div>

                <a
                  href={REGISTER_URL}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#1D6FE8] hover:bg-[#19B7A5] text-white font-bold text-sm transition-colors"
                >
                  <span>{lang === 'bn' ? 'প্ল্যান নিন' : 'Choose plan'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </article>

              {/* White Glossy Group Plan Card */}
              <article className="pcms-glossy-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-[#0F2A4A]">
                      {lang === 'bn'
                        ? 'গ্রুপ প্ল্যান (৩–৫টি সেন্টার)'
                        : 'Group Plan (3–5 centers)'}
                    </h3>
                    <span className="text-xs font-bold text-[#1D6FE8]">
                      {t(activePricing.group.badge)}
                    </span>
                  </div>
                  <p className="text-sm text-[#64748B]">
                    {lang === 'bn'
                      ? 'একজন গ্রুপ অ্যাডমিনের অধীনে ৩–৫টি সেন্টারের জন্য।'
                      : 'For 3–5 centers managed under one group admin.'}
                  </p>
                  <div>
                    <div className="text-4xl font-extrabold text-[#0F2A4A] tabular-nums">
                      {t(activePricing.group.price)}
                    </div>
                    <div className="text-sm font-semibold text-[#1D6FE8] mt-1 tabular-nums">
                      {t(activePricing.group.effective)}
                    </div>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#172B45] pt-2 border-t border-[#E3EEF9]">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#1D6FE8] shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'এক অ্যাকাউন্ট থেকে ৩–৫টি সেন্টার তদারকি'
                          : 'Oversee 3–5 centers under one admin'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#1D6FE8] shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'প্রতিটি সেন্টারের ডেটা সম্পূর্ণ আলাদা থাকবে'
                          : 'Strict data isolation per center'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#1D6FE8] shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'সেন্টারভিত্তিক আয়-ব্যয় ও কর্মীর বেতন হিসাব'
                          : 'Per-center income, expenses & staff salary'}
                      </span>
                    </li>
                  </ul>
                </div>

                <a
                  href={REGISTER_URL}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#EAF3FC] hover:bg-[#1D6FE8] text-[#0F2A4A] hover:text-white font-bold text-sm transition-colors"
                >
                  <span>{lang === 'bn' ? 'প্ল্যান নিন' : 'Choose plan'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </article>
            </div>

            <div className="mt-7 text-center space-y-2">
              <a
                href={SUBSCRIPTION_URL}
                className="inline-block text-sm font-bold text-[#1D6FE8] underline underline-offset-4 hover:text-[#0F2A4A]"
              >
                {lang === 'bn' ? 'সাবস্ক্রিপশন পেজ দেখুন' : 'View subscription page'}
              </a>
              <p className="text-xs text-[#64748B] max-w-2xl mx-auto">
                {lang === 'bn'
                  ? 'বিঃদ্রঃ সফটওয়্যার প্রতিষ্ঠান (Gazi Holding Ltd) প্রয়োজনে যেকোনো সময় সাবস্ক্রিপশন ও সেবার মূল্য পরিবর্তন করার অধিকার সংরক্ষণ করে।'
                  : 'Note: Gazi Holding Ltd reserves the right to change subscription and service pricing at any time.'}
              </p>
            </div>
          </div>
        </section>

        {/* =================================================================
            10. FAQ (6 Clickable Accordion Cards, First Open by Default)
           ================================================================= */}
        <section id="faq" className="py-16 sm:py-20 scroll-mt-24 pcms-defer-section">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#1D6FE8]">
                {lang === 'bn' ? 'সাধারণ প্রশ্ন' : 'Frequently asked questions'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
                {lang === 'bn' ? 'আপনার মনে যা জানতে ইচ্ছে হতে পারে' : 'Questions you may have'}
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q.en}
                    className={`pcms-glossy-card rounded-2xl overflow-hidden ${
                      isOpen ? 'border-[#1D6FE8]/35' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 font-bold text-[#0F2A4A] text-sm sm:text-base cursor-pointer"
                    >
                      <span>{t(faq.q)}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#1D6FE8] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#64748B] leading-relaxed">
                        {t(faq.a)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            11. GRADIENT CTA BANNER
           ================================================================= */}
        <section className="py-12 sm:py-16 pcms-defer-section">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Cyan-to-Royal-Blue Gradient CTA Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-[#06B6D4] via-[#1D6FE8] to-[#0F2A4A] p-8 sm:p-11 shadow-[0_18px_46px_rgba(29,111,232,0.22)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-white">
              <div className="space-y-2 max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {lang === 'bn'
                    ? 'সেন্টারের কাজ আরও গুছিয়ে শুরু করুন'
                    : 'Bring more structure to your clinic'}
                </h2>
                <p className="text-sm sm:text-base text-white/90">
                  {lang === 'bn'
                    ? 'PhysioCare সম্পর্কে জানতে বা ডেমো দেখতে আমাদের সঙ্গে কথা বলুন।'
                    : 'Talk to us to learn more or request a demo of PhysioCare.'}
                </p>
              </div>
              <a
                href={REGISTER_URL}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-2xl bg-white hover:bg-[#EAF3FC] text-[#0F2A4A] font-bold text-sm sm:text-base shadow-md transition-colors whitespace-nowrap"
              >
                <span>{lang === 'bn' ? 'ফ্রি ডেমো দেখুন' : 'See free demo'}</span>
                <ArrowRight className="w-4 h-4 text-[#1D6FE8]" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ===================================================================
          FOOTER
         =================================================================== */}
      <footer className="bg-[#0B2039] text-slate-300 py-12 mt-8 pcms-defer-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div className="space-y-3">
              <div className="text-lg font-extrabold text-white">
                PhysioCare Management System
              </div>
              <p className="text-sm text-slate-400 max-w-sm">
                {lang === 'bn'
                  ? 'বাংলাদেশের ফিজিওথেরাপি সেন্টারগুলোর দৈনন্দিন ব্যবস্থাপনার জন্য একটি বাংলা-প্রথম ওয়েব অ্যাপ।'
                  : 'A Bangla-first web app for the day-to-day management of physiotherapy centers in Bangladesh.'}
              </p>
              <div className="text-sm font-bold text-white">Gazi Holding Ltd</div>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="font-bold text-white">
                {lang === 'bn' ? 'যোগাযোগ' : 'Contact'}
              </div>
              <div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#06B6D4] transition-colors"
                >
                  WhatsApp: +8801630965636
                </a>
              </div>
              <div>
                <a
                  href="mailto:physioafride@gmail.com"
                  className="hover:text-[#06B6D4] transition-colors"
                >
                  physioafride@gmail.com
                </a>
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="font-bold text-white">
                {lang === 'bn' ? 'দরকারি লিংক' : 'Quick links'}
              </div>
              <div>
                <a href={LOGIN_URL} className="hover:text-[#06B6D4] transition-colors">
                  {lang === 'bn' ? 'লগইন' : 'Login'}
                </a>
              </div>
              <div>
                <a href={SUBSCRIPTION_URL} className="hover:text-[#06B6D4] transition-colors">
                  {lang === 'bn' ? 'সাবস্ক্রিপশন' : 'Subscription'}
                </a>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setPolicyOpen(true)}
                  className="text-left hover:text-[#06B6D4] transition-colors cursor-pointer"
                >
                  {lang === 'bn'
                    ? 'গোপনীয়তা নীতি ও সেবার শর্তাবলী'
                    : 'Privacy Policy & Terms'}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <span>
              © {new Date().getFullYear()} Gazi Holding Ltd.{' '}
              {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
            </span>
            <span>PhysioCare Management System</span>
          </div>
        </div>
      </footer>

      {/* Fixed Bottom-Right Green WhatsApp Support Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Support on WhatsApp"
        className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold shadow-[0_12px_28px_rgba(22,163,74,0.34)] transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 fill-current" />
        <span>{lang === 'bn' ? 'সাপোর্টে কথা বলুন' : 'Contact Support'}</span>
      </a>

      {/* ===================================================================
          SCREENSHOT LIGHTBOX MODAL
         =================================================================== */}
      {activeShot && (
        <div
          className="fixed inset-0 z-50 bg-[#0F2A4A]/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shot-modal-title"
          onClick={() => setActiveShot(null)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] bg-white rounded-3xl border border-[#DFEAF7] shadow-2xl p-5 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 id="shot-modal-title" className="text-lg font-extrabold text-[#0F2A4A]">
                {t(activeShot.title)}
              </h2>
              <button
                type="button"
                onClick={() => setActiveShot(null)}
                aria-label="Close screenshot preview"
                className="w-9 h-9 rounded-full bg-[#EAF3FC] text-[#0F2A4A] grid place-items-center hover:bg-[#D6E7FA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-auto rounded-2xl border border-[#DFEAF7] bg-[#F6FAFF]">
              <img
                src={activeShot.src}
                alt={t(activeShot.alt)}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          PRIVACY POLICY & TERMS MODAL
         =================================================================== */}
      {policyOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F2A4A]/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          onClick={() => setPolicyOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl border border-[#DFEAF7] shadow-2xl p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="policy-modal-title" className="text-xl font-extrabold text-[#0F2A4A]">
                  {lang === 'bn'
                    ? 'গোপনীয়তা নীতি ও সেবার শর্তাবলী'
                    : 'Privacy Policy & Terms of Service'}
                </h2>
                <p className="text-xs font-semibold text-[#64748B] mt-1">
                  {lang === 'bn'
                    ? 'কার্যকর তারিখ: ২৯ নভেম্বর, ২০২৬ · সংস্করণ ১.০ · Gazi Holding Ltd'
                    : 'Effective Date: 29 November 2026 · Version 1.0 · Gazi Holding Ltd'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPolicyOpen(false)}
                aria-label="Close privacy policy and terms"
                className="w-9 h-9 rounded-full bg-[#EAF3FC] text-[#0F2A4A] grid place-items-center hover:bg-[#D6E7FA] shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto py-3 border-y border-[#DFEAF7] space-y-4 text-sm text-[#172B45] leading-relaxed">
              {lang === 'bn' ? (
                <>
                  <h3 className="text-base font-extrabold text-[#0F2A4A]">
                    ভাগ ১: গোপনীয়তা নীতি
                  </h3>
                  <p>
                    ফিজিওকেয়ার ম্যানেজমেন্ট সফটওয়্যার পরিচালনা করে Gazi Holding Ltd, ঠিকানা: ৭৯, নিউ
                    কোলনী রোড, রায়পুর, লক্ষ্মীপুর, ইমেইল: physioafride@gmail.com। এটি ফিজিওথেরাপি
                    সেন্টারের জন্য রোগী, অ্যাপয়েন্টমেন্ট, বিল ও খরচ পরিচালনার সফটওয়্যার।
                  </p>
                  <p>
                    সেন্টারের অ্যাকাউন্ট ও সাবস্ক্রিপশনের তথ্য আমরা সংগ্রহ ও নিয়ন্ত্রণ করি। রোগীর
                    তথ্য প্রতিটি সেন্টার নিজে সংগ্রহ ও নিয়ন্ত্রণ করে; আমরা শুধু সেন্টারের হয়ে সংরক্ষণ ও
                    প্রক্রিয়া করি এবং কখনো বিক্রি বা বিজ্ঞাপনে ব্যবহার করি না।
                  </p>
                  <h3 className="text-base font-extrabold text-[#0F2A4A] pt-2">
                    ভাগ ২: সেবার শর্তাবলী
                  </h3>
                  <p className="p-3.5 rounded-2xl bg-[#EAF3FC] font-semibold text-[#0F2A4A]">
                    সফটওয়্যার প্রতিষ্ঠান (Gazi Holding Ltd) প্রয়োজনে যেকোনো সময় সাবস্ক্রিপশন প্ল্যান
                    ও সেবার মূল্য পরিবর্তন করার অধিকার সংরক্ষণ করে।
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#64748B]">
                    <li>
                      সেন্টার মালিক ও অনুমোদিত স্টাফরা নিজ নিজ অ্যাকাউন্টের পাসওয়ার্ড গোপন রাখবেন।
                    </li>
                    <li>
                      নতুন একক সেন্টারের জন্য ৫ দিনের ফ্রি ট্রায়াল প্রযোজ্য; ট্রায়াল শেষে সেবা চালু
                      রাখতে নির্ধারিত সাবস্ক্রিপশন নিতে হবে।
                    </li>
                  </ul>
                </>
              ) : (
                <>
                  <h3 className="text-base font-extrabold text-[#0F2A4A]">
                    Part 1: Privacy Policy
                  </h3>
                  <p>
                    PhysioCare Management Software (“Service”) is operated by Gazi Holding Ltd (79
                    New Colony Road, Raipur, Lakshmipur; Email: physioafride@gmail.com; Mobile:
                    01630965636). Center account and subscription data are managed by us, while
                    patient clinical records are collected and controlled exclusively by each center.
                  </p>
                  <p>
                    Data is protected with HTTPS encryption, role-based access control, and strict
                    center isolation. Centers have 90 days after expiry or cancellation to export
                    their data before deletion.
                  </p>
                  <h3 className="text-base font-extrabold text-[#0F2A4A] pt-2">
                    Part 2: Terms of Service
                  </h3>
                  <p className="p-3.5 rounded-2xl bg-[#EAF3FC] font-semibold text-[#0F2A4A]">
                    Gazi Holding Ltd reserves the right to modify subscription plans and service
                    pricing at any time.
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-[#64748B]">
                    <li>
                      Center owners are responsible for safeguarding login credentials and managing
                      staff role permissions.
                    </li>
                    <li>
                      New single centers receive a 5-day free trial; continued access requires an
                      active subscription plan.
                    </li>
                  </ul>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={PRIVACY_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-2xl bg-[#1D6FE8] hover:bg-[#155CC7] text-white text-sm font-bold transition-colors"
              >
                {lang === 'bn'
                  ? 'মূল PDF ফাইল দেখুন / ডাউনলোড করুন'
                  : 'Open / Download Attached PDF'}
              </a>
              <button
                type="button"
                onClick={() => setPolicyOpen(false)}
                className="px-5 py-2.5 rounded-2xl border border-[#DFEAF7] text-sm font-bold text-[#0F2A4A] hover:bg-[#EAF3FC] cursor-pointer transition-colors"
              >
                {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
