import { useState } from 'react';
import { Check, Menu, Minus, Plus, Star, X } from 'lucide-react';
import { PaygccLogo, PaymentBadgeSvg } from './BrandAssets';
import { ClientsCarousel } from './ClientsCarousel';
import { CountUpStat, Reveal } from './MotionPrimitives';
import { PaymentMethodsMarquee } from './PaymentMethodsMarquee';
import { PAYGCC_FAQS, PAYGCC_STATS } from '../data/paygccContent';

interface Option3Props {
  onOpenContact: (mode?: 'contact' | 'trial') => void;
  onOpenLegal: (key: 'privacy' | 'terms' | 'refund') => void;
}

const MENU_LINKS = [
  { label: 'About', href: '#opt3-about' },
  { label: 'Features', href: '#opt3-features' },
  { label: 'Plugins', href: '#opt3-plugins' },
  { label: 'Solutions', href: '#opt3-plans' },
  { label: 'FAQ', href: '#opt3-faq' },
  { label: 'Contact Us', href: '#opt3-cta' },
];

const PLAN_CARDS = [
  {
    badge: 'SMS & EMAIL',
    badgeClass: 'bg-slate-200/80 text-[#314655]',
    cardClass: 'from-[#E2F2FB] via-[#CBE7FA] to-[#A9D5F5]',
    cardLogoDark: false,
    railId: 'benefit' as const,
    name: 'Online Invoicing',
    headline: 'Pay via Link',
    desc: 'Send payment links to clients via SMS & EMAIL and manage records easily.',
    ctaClass: 'border border-slate-300 bg-white text-[#111111] hover:border-[#7364FF] hover:text-[#7364FF]',
    highlight: false,
    features: [
      'Instant online registration for free',
      'Pay or collect school fees anywhere',
      'Integrated with all Bahrain gateways',
      'Debit & credit cards accepted',
      'Simple record management',
    ],
  },
  {
    badge: 'ONE TIME FEE',
    badgeClass: 'bg-[#54EFB7] text-[#0d2f24]',
    cardClass: 'from-[#E7FFF5] via-[#B4F8DD] to-[#54EFB7]',
    cardLogoDark: false,
    railId: 'mastercard' as const,
    name: 'Direct Bank Gateway',
    headline: '0% Per Sale',
    desc: 'One contract, one service directly connected to your local bank account.',
    ctaClass: 'bg-[#54EFB7] text-[#0d2f24] hover:bg-[#3ee4a9]',
    highlight: true,
    features: [
      'No expensive percentage per sale',
      'Sign directly with your local bank',
      'Quick & seamless zero-downtime setup',
      'Data remains private and secure',
      'BENEFIT, Visa, Mastercard, Knet, mada, Amex',
    ],
  },
  {
    badge: 'READY INTEGRATIONS',
    badgeClass: 'bg-slate-200/80 text-[#314655]',
    cardClass: 'from-[#314655] via-[#1C2730] to-[#0E1318]',
    cardLogoDark: true,
    railId: 'visa' as const,
    name: 'E-Commerce Plugins',
    headline: '7+ Plugins',
    desc: 'Ready-made integrations for stores, schools, and custom ERP systems.',
    ctaClass: 'border border-slate-300 bg-white text-[#111111] hover:border-[#7364FF] hover:text-[#7364FF]',
    highlight: false,
    features: [
      'Shopify & WooCommerce',
      'Magento & OpenCart',
      'PrestaShop & WordPress',
      'Joomla & Custom API ERP',
      'Buy Now Pay Later financing',
    ],
  },
];

export function Option3({ onOpenContact, onOpenLegal }: Option3Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  return (
    <div
      className="min-h-screen bg-white text-[#111111]"
      style={{ fontFamily: 'var(--font-opt2-sans)' }}
    >
      {/* ══════════════════════════════════════════════════════════════════
          1. SHINE REFERENCE HERO CONTAINER — Minimal header (logo left +
             "Menu •" pill right), serif H1, right copy + dual pills,
             5-star badge bottom-left, 3 fanned cards bleeding past bottom
      ══════════════════════════════════════════════════════════════════ */}
      <div className="mx-auto max-w-[1360px] px-3 pt-3 sm:px-5 sm:pt-4">
        <section className="relative rounded-[28px] bg-gradient-to-br from-[#F3F5F1] via-[#F7F8F5] to-[#E6EFEA] pb-16 sm:pb-24 lg:pb-28">
          {/* Exact Shine minimal header inside hero card with centered menu items */}
          <header className="relative z-30 flex items-center justify-between gap-4 px-5 py-5 sm:px-10 sm:py-7">
            <a href="#opt3-top" className="shrink-0 whitespace-nowrap" aria-label="PAYGCC Home">
              <PaygccLogo className="h-8 w-auto" showWordmark />
            </a>

            {/* Centered inline menu items (desktop) */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-1 rounded-full border border-white/80 bg-white/75 px-2 py-1.5 shadow-[0_4px_18px_rgba(15,23,42,0.05)] backdrop-blur-xs"
            >
              {MENU_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-1.5 text-[13px] font-medium text-[#222222] transition-colors hover:bg-[#54EFB7]/35 hover:text-[#0d2f24] whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right: Desktop Get In Touch pill + Mobile "Menu •" pill trigger */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenContact('contact')}
                className="hidden h-[40px] items-center justify-center rounded-full bg-[#54EFB7] px-5 text-[13px] font-semibold text-[#0d2f24] shadow-[0_6px_18px_rgba(39,206,154,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3ee4a9] whitespace-nowrap shrink-0 cursor-pointer lg:inline-flex"
              >
                Get In Touch
              </button>

              <button
                type="button"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex h-[40px] items-center gap-3 rounded-full bg-white px-5 text-[13px] font-medium text-[#111111] shadow-[0_6px_18px_rgba(15,23,42,0.06)] transition-all hover:shadow-[0_10px_24px_rgba(15,23,42,0.1)] cursor-pointer lg:hidden"
              >
                <span>{menuOpen ? 'Close' : 'Menu'}</span>
                {menuOpen ? (
                  <X className="h-3.5 w-3.5 text-[#111111]" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Minimal floating mobile menu panel */}
            {menuOpen && (
              <div className="animate-menu-drop absolute right-5 top-[70px] w-[260px] max-w-[calc(100vw-3rem)] rounded-[22px] border border-slate-200/80 bg-white p-4 shadow-[0_20px_50px_rgba(15,23,42,0.14)] sm:right-10 lg:hidden">
                <nav aria-label="Option 3 menu" className="flex flex-col gap-1">
                  {MENU_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[42px] items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-[#111111] transition-colors hover:bg-[#EEFBF5] hover:text-[#1CB98A]"
                    >
                      <span>{link.label}</span>
                      <Menu className="h-3.5 w-3.5 opacity-30" />
                    </a>
                  ))}
                </nav>
                <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                  <a
                    href="tel:+97317404977"
                    className="block px-3.5 py-1 text-[12px] font-medium text-[#1DB385]"
                  >
                    +973 17 404 977
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenContact('contact');
                    }}
                    className="w-full rounded-full bg-[#54EFB7] py-2.5 text-[12.5px] font-semibold text-[#0d2f24] transition-colors hover:bg-[#3ee4a9] cursor-pointer"
                  >
                    Get In Touch
                  </button>
                </div>
              </div>
            )}
          </header>

          {/* Hero Main Grid */}
          <div id="opt3-top" className="relative px-6 pt-4 sm:px-10 lg:pt-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Left giant editorial serif headline */}
              <div className="lg:col-span-7">
                <h1
                  className="animate-hero-up text-[clamp(2.55rem,5.2vw,4.35rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#111111]"
                  style={{ fontFamily: 'var(--font-opt2-serif)' }}
                >
                  The Latest Solution
                  <br />
                  to Simplify Online
                  <br />
                  Transactions
                </h1>
              </div>

              {/* Right concise intro paragraph + dual pill CTAs */}
              <div className="animate-hero-up animate-delay-100 lg:col-span-5 lg:pl-8 lg:pt-3">
                <p className="max-w-xs text-[14.5px] leading-[1.55] text-[#2d3538]">
                  We take your business to a new level of convenience when accepting payments
                  online.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenContact('trial')}
                    className="inline-flex h-[40px] items-center justify-center rounded-full bg-[#54EFB7] px-5 text-[12.5px] font-semibold text-[#0d2f24] transition-all hover:-translate-y-0.5 hover:bg-[#3ee4a9] cursor-pointer"
                  >
                    Try For Free
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenContact('contact')}
                    className="inline-flex h-[40px] items-center justify-center rounded-full border border-slate-300/80 bg-white/90 px-5 text-[12.5px] font-medium text-[#111111] transition-colors hover:border-[#7364FF] hover:text-[#7364FF] cursor-pointer"
                  >
                    Discover More
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom row inside rounded hero: rating proof left + 3 overlapping fanned cards bleeding over bottom edge */}
            <div className="mt-14 grid grid-cols-1 items-end gap-10 lg:mt-16 lg:grid-cols-12">
              <div className="lg:col-span-4 lg:pb-2">
                <div className="flex items-center gap-0.5 text-[#111111]" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-2 text-[12.5px] font-medium text-[#2d3538]">
                  75% of Bahrain &amp; GCC startups
                </p>
              </div>

              {/* Exact signature 3 fanned vertical cards centered cleanly on mobile & bleeding downward on desktop */}
              <div className="lg:col-span-8">
                <div className="relative mx-auto h-[230px] w-full max-w-[290px] sm:h-[305px] sm:max-w-[500px] lg:ml-auto lg:mr-0 lg:-mb-36">
                  {/* Right card — Soft Mint Silver */}
                  <div className="animate-float-soft absolute bottom-0 right-0 flex h-[190px] w-[124px] rotate-[16deg] flex-col justify-between rounded-[18px] bg-gradient-to-br from-[#F2FBF7] via-[#D9F4E9] to-[#A6E8CF] p-3.5 shadow-[0_24px_55px_rgba(15,23,42,0.16)] sm:h-[290px] sm:w-[190px] sm:rounded-[20px] sm:p-5">
                    <span className="text-[9.5px] font-bold tracking-[0.14em] text-[#114233]/75 sm:text-[11px]">
                      PAYGCC
                    </span>
                    <div className="flex items-center justify-between">
                      <div className="h-5 w-7 rounded bg-white/80 shadow-inner sm:h-7 sm:w-9" />
                      <PaymentBadgeSvg id="visa" className="h-3.5 w-auto sm:h-4" />
                    </div>
                  </div>

                  {/* Center card — Pale Sky/Purple tint */}
                  <div className="animate-float-gentle absolute bottom-2 left-1/2 flex h-[198px] w-[128px] -translate-x-1/2 rotate-[2deg] flex-col justify-between rounded-[18px] bg-gradient-to-br from-[#E4E9FF] via-[#CBD3FF] to-[#9AA8FF] p-3.5 shadow-[0_28px_60px_rgba(15,23,42,0.18)] sm:h-[300px] sm:w-[195px] sm:rounded-[20px] sm:p-5">
                    <span className="text-[9.5px] font-bold tracking-[0.14em] text-[#282266]/80 sm:text-[11px]">
                      PAYGCC
                    </span>
                    <div className="flex items-center justify-between">
                      <div className="h-5 w-7 rounded bg-white/80 shadow-inner sm:h-7 sm:w-9" />
                      <PaymentBadgeSvg id="mastercard" className="h-4 w-auto sm:h-5" />
                    </div>
                  </div>

                  {/* Left card — Deep Slate Black (exact focal hero card) */}
                  <div className="animate-float-soft absolute bottom-0 left-0 flex h-[190px] w-[126px] -rotate-[16deg] flex-col justify-between rounded-[18px] bg-gradient-to-br from-[#314655] via-[#1C252C] to-[#0D1115] p-3.5 text-white shadow-[0_32px_70px_rgba(15,23,42,0.38)] sm:h-[290px] sm:w-[192px] sm:rounded-[20px] sm:p-5">
                    <div className="flex items-center justify-between">
                      <PaygccLogo className="h-4 w-auto sm:h-5" />
                      <span className="text-[8.5px] font-bold tracking-[0.14em] text-[#54EFB7] sm:text-[10px]">
                        PAYGCC
                      </span>
                    </div>
                    <div className="space-y-2 sm:space-y-3">
                      <div className="h-5 w-7 rounded bg-gradient-to-br from-[#d9e0e6] to-[#92a0ad] sm:h-7 sm:w-9" />
                      <div className="flex items-center justify-between">
                        <PaymentBadgeSvg
                          id="benefit"
                          className="h-4 w-auto rounded bg-white px-1 py-0.5 sm:h-5"
                        />
                        <span className="text-[8px] text-slate-300 sm:text-[9px]">0% FEE</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          2. "PAYGCC in numbers" — exact 3-zone header + 4 horizontal stats
      ══════════════════════════════════════════════════════════════════ */}
      <section id="opt3-numbers" className="bg-white pb-16 pt-24 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <p className="max-w-[230px] text-[13px] leading-[1.5] text-slate-500 md:col-span-3">
                We Superpower enterprises and startups across Bahrain &amp; GCC.
              </p>

              <h2
                className="text-[clamp(2.4rem,4.6vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111111] md:col-span-6 md:text-center"
                style={{ fontFamily: 'var(--font-opt2-serif)' }}
              >
                PAYGCC in
                <br />
                numbers
              </h2>

              <div className="md:col-span-3 md:flex md:justify-end">
                <a
                  href="#opt3-plans"
                  className="inline-flex h-[40px] items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-[12.5px] font-medium text-[#111111] transition-colors hover:border-[#7364FF] hover:text-[#7364FF]"
                >
                  Learn More
                </a>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-slate-200 pt-10 lg:grid-cols-4">
            {PAYGCC_STATS.map((stat, idx) => (
              <Reveal key={stat.label} delayMs={idx * 70}>
                <div className="flex items-center gap-3.5">
                  <p className="text-[clamp(2.1rem,3vw,2.75rem)] font-normal tracking-tight text-[#111111] tabular-nums">
                    <CountUpStat rawValue={stat.value} />
                  </p>
                  <p className="text-[11.5px] leading-snug text-slate-500">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Scrollable PAYGCC client logos with arrows & dots */}
          <Reveal delayMs={90} className="mt-14 border-t border-slate-100 pt-10">
            <ClientsCarousel theme="light" />
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          3. SPLIT 3-CARD FAN — "Quick & Easy Setup"
      ══════════════════════════════════════════════════════════════════ */}
      <section id="opt3-features" className="overflow-hidden bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            {/* Left fanned card trio centered cleanly on mobile & desktop */}
            <Reveal direction="left" className="lg:col-span-6 lg:-ml-6">
              <div className="relative mx-auto h-[265px] w-full max-w-[300px] sm:h-[365px] sm:max-w-[440px]">
                <div className="animate-float-soft absolute right-0 top-1 flex h-[210px] w-[142px] rotate-[16deg] flex-col justify-between rounded-[20px] bg-gradient-to-br from-[#F2FBF7] to-[#B7F2DC] p-4 shadow-xl sm:h-[310px] sm:w-[205px] sm:rounded-[22px] sm:p-5">
                  <span className="text-[10px] font-bold tracking-widest text-[#114233]/75 sm:text-[11px]">
                    PAYGCC
                  </span>
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-7 rounded bg-white/80 sm:h-7 sm:w-9" />
                    <PaymentBadgeSvg id="visa" className="h-3.5 w-auto sm:h-4" />
                  </div>
                </div>

                <div className="animate-float-gentle absolute left-1/2 top-4 flex h-[215px] w-[145px] -translate-x-1/2 -rotate-[4deg] flex-col justify-between rounded-[20px] bg-gradient-to-br from-[#E3E8FF] to-[#9AA8FF] p-4 shadow-2xl sm:top-6 sm:h-[315px] sm:w-[210px] sm:rounded-[22px] sm:p-5">
                  <span className="text-[10px] font-bold tracking-widest text-[#282266]/80 sm:text-[11px]">
                    PAYGCC
                  </span>
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-7 rounded bg-white/80 sm:h-7 sm:w-9" />
                    <PaymentBadgeSvg id="mastercard" className="h-4 w-auto sm:h-5" />
                  </div>
                </div>

                <div className="animate-float-soft absolute left-0 top-10 flex h-[210px] w-[142px] -rotate-[22deg] flex-col justify-between rounded-[20px] bg-gradient-to-br from-[#314655] to-[#0E1318] p-4 text-white shadow-[0_26px_55px_rgba(15,23,42,0.34)] sm:top-14 sm:h-[310px] sm:w-[205px] sm:rounded-[22px] sm:p-5">
                  <span className="text-[10px] font-bold tracking-widest text-[#54EFB7] sm:text-[11px]">
                    PAYGCC
                  </span>
                  <div className="flex items-center justify-between">
                    <PaymentBadgeSvg
                      id="benefit"
                      className="h-4 w-auto rounded bg-white px-1 py-0.5 sm:h-5"
                    />
                    <span className="text-[9px] text-slate-300 sm:text-[10px]">Direct Bank</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right serif copy & dual pill buttons */}
            <Reveal direction="right" delayMs={100} className="lg:col-span-6 lg:pl-8">
              <h2
                className="text-[clamp(2.25rem,3.8vw,3.3rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#111111]"
                style={{ fontFamily: 'var(--font-opt2-serif)' }}
              >
                Quick &amp; Easy
                <br />
                Setup
              </h2>

              <p className="mt-6 max-w-md text-[14.5px] leading-[1.68] text-slate-600">
                Our process is virtually seamless, so as not to interrupt the flow of business and
                ensure that you will not face any disconnections from your customers while migrating
                your payment system to PAYGCC.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact('trial')}
                  className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#54EFB7] px-6 text-[13px] font-semibold text-[#0d2f24] transition-all hover:-translate-y-0.5 hover:bg-[#3ee4a9] cursor-pointer"
                >
                  Try For Free
                </button>
                <button
                  type="button"
                  onClick={() => onOpenContact('contact')}
                  className="inline-flex h-[42px] items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-[13px] font-medium text-[#111111] transition-colors hover:border-[#7364FF] hover:text-[#7364FF] cursor-pointer"
                >
                  Learn more
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          4. ASYMMETRIC 3-CARD BENTO — "Explore the PAYGCC payment gateway"
             Incorporating ALL 3 original PAYGCC illustrations
      ══════════════════════════════════════════════════════════════════ */}
      <section id="opt3-plugins" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <Reveal>
            <h2
              className="max-w-xl text-[clamp(2.15rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#111111]"
              style={{ fontFamily: 'var(--font-opt2-serif)' }}
            >
              Explore the PAYGCC
              <br />
              payment gateway
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Wide vibrant PAYGCC Mint card (exact reference left wide card) */}
            <Reveal className="lg:col-span-6">
              <div className="flex h-full min-h-[390px] flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-[#6DF5C4] via-[#54EFB7] to-[#29CF9B] p-8">
                <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-7">
                    <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0d2f24]/10">
                      <PaygccLogo className="h-5 w-auto" />
                    </div>
                    <h3 className="text-[22px] font-semibold leading-[1.22] tracking-tight text-[#0d2f24]">
                      One Time Fees, No more expensive percentage per sale
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#0d2f24]/85">
                      Sign directly with your local bank and connect your payment gateway directly
                      with your bank account. One contract one service has it all.
                    </p>
                  </div>
                  <div className="flex justify-center sm:col-span-5">
                    <img
                      src="/assets/paygcc/ill-balloon.png"
                      alt="One Time Fees hot air balloon illustration"
                      referrerPolicy="no-referrer"
                      className="animate-float-gentle h-[165px] w-auto object-contain drop-shadow-xl sm:h-[215px]"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenContact('contact')}
                    className="inline-flex h-[40px] items-center justify-center rounded-full bg-[#0a0b0f] px-6 text-[12.5px] font-semibold text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    Learn more
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Center tall soft-mint card with original phone solution illustration */}
            <Reveal delayMs={80} className="lg:col-span-3">
              <div className="flex h-full min-h-[390px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#EEFBF5] p-6">
                <p className="text-[11px] font-bold tracking-widest text-[#314655]">PAYGCC</p>
                <div className="my-4 flex justify-center">
                  <img
                    src="/assets/paygcc/ill-phone-solution.png"
                    alt="Online Business Payment Solution phone illustration"
                    referrerPolicy="no-referrer"
                    className="animate-float-soft h-[200px] w-auto object-contain drop-shadow-md"
                  />
                </div>
                <p className="text-[14.5px] font-semibold leading-snug text-[#111111]">
                  Upgraded Checkout Experience across Shopify, Magento, OpenCart &amp; WooCommerce
                </p>
              </div>
            </Reveal>

            {/* Right tall soft-purple card with original hand-with-phone illustration */}
            <Reveal delayMs={150} className="lg:col-span-3">
              <div className="flex h-full min-h-[390px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#F3F1FF] p-6">
                <p className="text-[14.5px] font-semibold leading-snug text-[#111111]">
                  Alternative Financing — Buy now and pay later through PAYGCC
                </p>
                <div className="my-4 flex items-center justify-center rounded-2xl bg-white p-3 shadow-sm">
                  <img
                    src="/assets/paygcc/ill-hero-pay.png"
                    alt="PAYGCC mobile payment illustration showing BENEFIT, Visa, Mastercard, and mada"
                    referrerPolicy="no-referrer"
                    className="h-[140px] w-auto object-contain"
                  />
                </div>
                <p className="text-[11px] font-bold tracking-widest text-[#7364FF]">PAYGCC</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          5. EDITORIAL ABOUT & TESTIMONIAL — Exact Shine layout + Faeqa
      ══════════════════════════════════════════════════════════════════ */}
      <section id="opt3-about" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="text-[12px] font-medium text-slate-500">Customer testimonial</p>
              <div className="mt-5 flex items-center gap-3.5">
                <img
                  src="/assets/paygcc/faeqa-janahi.png"
                  alt="Faeqa Janahi, CEO & Co-Founder, Leenaz Design"
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 rounded-2xl object-cover object-top ring-2 ring-[#54EFB7]/60"
                />
                <div>
                  <p className="text-[14px] font-semibold text-[#111111]">Faeqa Janahi</p>
                  <p className="text-[11.5px] text-slate-500">CEO &amp; Co-Founder, Leenaz Design</p>
                </div>
              </div>
              <p className="mt-4 max-w-[260px] text-[13px] italic leading-relaxed text-slate-600">
                “Setting up services with paygcc is a fast and easy process, directly with your
                Bank accounts.”
              </p>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-8">
              <p className="text-[clamp(1.25rem,2.1vw,1.65rem)] font-medium leading-[1.42] tracking-[-0.015em] text-[#111111]">
                PAYGCC is an online invoicing system for businesses to manage their payments by
                sending links to their clients via SMS &amp; EMAIL. Parents and schools can
                instantly register online, pay or collect school fees from anywhere &amp; manage
                records easily.
              </p>

              <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-slate-200 pt-10">
                <p className="text-[clamp(3.2rem,5.5vw,4.6rem)] font-semibold leading-none tracking-[-0.03em] text-[#111111] tabular-nums">
                  <CountUpStat rawValue="75%" />
                </p>
                <p className="max-w-[210px] text-[13px] leading-snug text-slate-500">
                  Bahrain &amp; GCC Startups
                  <br />
                  One contract one service has it all.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenContact('contact')}
                className="mt-8 inline-flex h-[40px] items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-[12.5px] font-medium text-[#111111] transition-colors hover:border-[#7364FF] hover:text-[#7364FF] cursor-pointer"
              >
                Contact Us
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          6. 3-COLUMN SOLUTIONS GRID — Exact Shine "Everything you need to
             spend less" cards with mini card previews & checklists
      ══════════════════════════════════════════════════════════════════ */}
      <section id="opt3-plans" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <Reveal className="text-center">
            <h2
              className="mx-auto max-w-2xl text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111]"
              style={{ fontFamily: 'var(--font-opt2-serif)' }}
            >
              Everything you
              <br />
              need to accept payments
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PLAN_CARDS.map((plan, idx) => (
              <Reveal key={plan.name} delayMs={idx * 90}>
                <article
                  className={`relative flex h-full flex-col rounded-[22px] border p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)] ${
                    plan.highlight
                      ? 'border-[#54EFB7] bg-white shadow-[0_14px_34px_rgba(39,206,154,0.12)]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {/* Top floating pill badge */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className={`inline-block rounded-full px-3.5 py-1 text-[10px] font-bold tracking-wider whitespace-nowrap ${plan.badgeClass}`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  {/* Mini tilted card preview box matching Shine reference */}
                  <div className="flex h-[138px] items-center justify-center overflow-hidden rounded-[14px] bg-[#F6F7F5] pt-5">
                    <div
                      className={`flex h-[112px] w-[178px] flex-col justify-between rounded-t-[14px] bg-gradient-to-br p-4 shadow-md ${plan.cardClass}`}
                    >
                      <span
                        className={`text-[10px] font-bold tracking-widest ${
                          plan.cardLogoDark ? 'text-[#54EFB7]' : 'text-[#111111]/70'
                        }`}
                      >
                        PAYGCC
                      </span>
                      <div className="flex items-center justify-between">
                        <div className="h-5 w-7 rounded bg-white/70" />
                        <PaymentBadgeSvg
                          id={plan.railId}
                          className={`h-4 w-auto ${
                            plan.railId === 'benefit' || plan.cardLogoDark
                              ? 'rounded bg-white px-1 py-0.5'
                              : ''
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <h3 className="text-[14px] font-semibold text-[#111111]">{plan.name}</h3>
                    <p className="mt-1 text-[24px] font-semibold tracking-tight text-[#111111]">
                      {plan.headline}
                    </p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">{plan.desc}</p>

                    <button
                      type="button"
                      onClick={() => onOpenContact('trial')}
                      className={`mt-5 inline-flex h-[40px] w-full items-center justify-center rounded-full text-[12.5px] font-semibold transition-colors cursor-pointer ${plan.ctaClass}`}
                    >
                      Get started now
                    </button>

                    <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-[12px] text-slate-600">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1FB98B]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onOpenContact('contact')}
              className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#111111] px-7 text-[12.5px] font-semibold text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              Discover More
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          7. PAYMENT METHODS STRIP — Exact Option 1 2x5 cards cleanly styled
      ══════════════════════════════════════════════════════════════════ */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1040px] px-5 text-center sm:px-8">
          <Reveal>
            <h2
              className="mx-auto max-w-xl text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[#111111]"
              style={{ fontFamily: 'var(--font-opt2-serif)' }}
            >
              Ever-growing range of payment methods
            </h2>
          </Reveal>

          <Reveal delayMs={90} className="mt-8">
            <PaymentMethodsMarquee variant="rounded" />
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          7B. FAQs ACCORDION — Exact same design & content as Option 2
      ══════════════════════════════════════════════════════════════════ */}
      <section id="opt3-faq" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[780px] px-5 sm:px-8">
          <Reveal>
            <h2
              className="text-left text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#111111]"
              style={{ fontFamily: 'var(--font-opt2-serif)' }}
            >
              FAQs
            </h2>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-10 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {PAYGCC_FAQS.map((item, i) => {
                const isOpen = openFaqIdx === i;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left text-[16px] font-medium leading-[1.45] text-[#111111] transition-colors hover:text-[#1CB98A] sm:text-[17px] cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <span className="shrink-0 text-[#111111]" aria-hidden="true">
                        {isOpen ? (
                          <Minus className="h-5 w-5" strokeWidth={1.75} />
                        ) : (
                          <Plus className="h-5 w-5" strokeWidth={1.75} />
                        )}
                      </span>
                    </button>
                    <div className="accordion-content" data-open={isOpen}>
                      <div className="accordion-inner">
                        <p className="pb-6 pr-8 text-[15px] leading-[1.65] text-[#666666]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          8. GRADIENT CALLOUT BANNER — "Ready to put our numbers to the test?"
      ══════════════════════════════════════════════════════════════════ */}
      <section id="opt3-cta" className="bg-white pb-20 pt-14">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <Reveal direction="scale">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#6DF5C4] via-[#54EFB7] to-[#D4CEFF] px-8 py-14 sm:px-14 sm:py-16">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="relative z-10 lg:col-span-7">
                  <h2
                    className="text-[clamp(2.1rem,3.8vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#0a0b0f]"
                    style={{ fontFamily: 'var(--font-opt2-serif)' }}
                  >
                    Ready to put our
                    <br />
                    numbers to the test?
                  </h2>
                  <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-[#0d2f24]/85">
                    One contract one service has it all. Sign directly with your local bank and
                    connect your payment gateway directly with your bank account.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenContact('trial')}
                      className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#0a0b0f] px-7 text-[12.5px] font-semibold tracking-wider text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      TRY FOR FREE
                    </button>
                    <a
                      href="tel:+97317404977"
                      className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#0a0b0f]/25 bg-white/35 px-6 text-[12px] font-semibold text-[#0a0b0f] backdrop-blur-xs transition-colors hover:bg-white/65"
                    >
                      Call +973 17 404 977
                    </a>
                  </div>
                </div>

                {/* Tilted dual cards centered cleanly on every viewport */}
                <div className="lg:col-span-5">
                  <div className="relative mx-auto h-[175px] w-full max-w-[270px] sm:h-[210px] sm:max-w-[330px]">
                    <div className="animate-float-soft absolute left-0 top-10 h-[118px] w-[180px] -rotate-[14deg] rounded-[16px] bg-gradient-to-br from-[#7364FF] to-[#4F41D4] p-3.5 shadow-2xl sm:top-11 sm:h-[150px] sm:w-[230px] sm:rounded-[18px] sm:p-4">
                      <p className="text-[10px] font-bold tracking-widest text-white/85 sm:text-[11px]">
                        PAYGCC · 0%
                      </p>
                    </div>
                    <div className="animate-float-gentle absolute right-0 top-0 flex h-[118px] w-[180px] rotate-[14deg] flex-col justify-between rounded-[16px] bg-gradient-to-br from-[#314655] to-[#0a0b0f] p-4 text-white shadow-2xl sm:h-[150px] sm:w-[230px] sm:rounded-[18px] sm:p-5">
                      <PaygccLogo className="h-5 w-auto sm:h-6" />
                      <div className="flex items-center justify-between text-[9px] text-slate-300 sm:text-[10px]">
                        <span>Direct Bank</span>
                        <span className="text-[#54EFB7]">Bahrain &amp; GCC</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          9. EXACT SHINE MINIMAL FOOTER + GIANT CROPPED "PAYGCC" WORDMARK
      ══════════════════════════════════════════════════════════════════ */}
      <footer className="overflow-hidden bg-white pt-10">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div
            className="flex flex-wrap items-center justify-between gap-6 pb-8 text-[17px] font-medium text-[#111111]"
            style={{ fontFamily: 'var(--font-opt2-serif)' }}
          >
            <a href="#opt3-about" className="hover:text-[#1CB98A] transition-colors">
              About
            </a>
            <a href="#opt3-features" className="hover:text-[#1CB98A] transition-colors">
              Features
            </a>
            <a href="#opt3-plugins" className="hover:text-[#1CB98A] transition-colors">
              Plugins
            </a>
            <a href="#opt3-plans" className="hover:text-[#1CB98A] transition-colors">
              Solutions
            </a>
            <a href="#opt3-faq" className="hover:text-[#1CB98A] transition-colors">
              FAQ
            </a>
            <button
              type="button"
              onClick={() => onOpenContact('contact')}
              className="hover:text-[#1CB98A] transition-colors cursor-pointer"
            >
              Contact
            </button>
            <a href="tel:+97317404977" className="hover:text-[#1CB98A] transition-colors">
              +973 17404 977
            </a>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-slate-200 py-6 text-[12px] text-slate-500 sm:flex-row sm:items-center">
            <p>PAYGCC · All rights reserved · ©2026</p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#111111] cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#111111] cursor-pointer"
              >
                Terms And Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('refund')}
                className="hover:text-[#111111] cursor-pointer"
              >
                Refund Policy
              </button>
            </div>
          </div>
        </div>

        {/* Signature giant cropped edge-to-edge brand wordmark */}
        <div
          aria-hidden="true"
          className="mt-4 overflow-hidden text-center leading-[0.74] tracking-[-0.04em] text-[#222222] select-none"
        >
          <p className="-mb-[0.14em] text-[clamp(3.6rem,20vw,21rem)] font-bold">PAYGCC</p>
        </div>
      </footer>
    </div>
  );
}
