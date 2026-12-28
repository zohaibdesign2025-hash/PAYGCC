import { useState } from 'react';
import {
  ArrowRight,
  CreditCard,
  Layers,
  MessageSquare,
  Minus,
  Plus,
  Shield,
  Sparkles,
  Twitter,
} from 'lucide-react';
import { PaygccLogo, PaymentBadgeSvg } from './BrandAssets';
import { CountUpStat, Reveal } from './MotionPrimitives';
import {
  PAYGCC_CLIENTS,
  PAYGCC_FAQS,
  PAYGCC_STATS,
  PAYMENT_METHOD_GRID,
} from '../data/paygccContent';

interface Option2Props {
  onOpenContact: (mode?: 'contact' | 'trial') => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about', active: true },
  { label: 'Features', href: '#features', active: false },
  { label: 'Plugins', href: '#plugins', active: false },
  { label: 'FAQ', href: '#faq', active: false },
  { label: 'Contact Us', href: '#contact-cta', active: false },
];

const PLUGIN_LIST = [
  'Shopify',
  'Magento',
  'OpenCart',
  'WooCommerce',
  'PrestaShop',
  'WordPress',
  'Joomla',
  'Custom API ERP',
] as const;

export function Option2({ onOpenContact }: Option2Props) {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  return (
    <div
      className="min-h-screen bg-white text-[#111111]"
      style={{ fontFamily: 'var(--font-opt2-sans)' }}
    >
      {/* ══════════════════════════════════════════════════════════════════
          1. DARK HEADER — Exact Option 2 pill nav & right pill CTA
             with 100% identical Option 1 navigation labels & actions
      ══════════════════════════════════════════════════════════════════ */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0a0b0f]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
          {/* Left: Exact same PAYGCC logo used in the footer */}
          <a href="#top" className="shrink-0 whitespace-nowrap" aria-label="PAYGCC Home">
            <PaygccLogo className="h-9 w-auto" showWordmark dark />
          </a>

          {/* Center: Pill nav group with solid white active pill */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`rounded-full px-5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  item.active
                    ? 'bg-white text-[#0a0b0f]'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Bright PAYGCC Mint pill CTA matching reference pill shape */}
          <button
            type="button"
            onClick={() => onOpenContact('contact')}
            className="inline-flex h-[40px] items-center justify-center rounded-full bg-[#54EFB7] px-6 text-[13px] font-semibold text-[#0a0b0f] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3ee4a9] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get In Touch
          </button>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════════
          2. DARK HERO — Option 2 grid, Light-Italic + Bold headline,
             2-card dark bento row, and dark client trust bar
             with 100% identical Option 1 copy
      ══════════════════════════════════════════════════════════════════ */}
      <section
        id="top"
        className="relative overflow-hidden bg-[#0a0b0f] pb-0 pt-14 text-white lg:pt-20"
      >
        {/* Subtle dark architectural grid matching reference hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_35%,transparent_100%)]"
        />

        {/* Subtle ambient purple radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-[380px] w-[700px] -translate-x-1/2 rounded-full bg-[#7364FF]/15 blur-[110px]"
        />

        <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
          {/* Mixed Light-Italic + Bold centered hero headline — exact Option 1 H1 text */}
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="animate-hero-up text-[clamp(2.5rem,5.4vw,4.35rem)] leading-[1.08] tracking-[-0.03em] text-white">
              <span className="font-light italic text-slate-100">The Latest Solution </span>
              <span className="font-bold">to</span>
              <br />
              <span className="font-bold">Simplify Online Transactions</span>
            </h1>

            <p className="animate-hero-up animate-delay-100 mx-auto mt-5 max-w-xl text-[14.5px] text-slate-400">
              We take your business to a new level of convenience when accepting payments online.
            </p>
          </div>

          {/* 2-Card Asymmetric Dark Bento Row */}
          <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Wide Dark Card — Dual tilted cards + Option 1 value copy */}
            <div className="animate-hero-up animate-delay-200 relative overflow-hidden rounded-[26px] border border-white/10 bg-[#14151c] p-6 sm:p-9 lg:col-span-8">
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                <div className="relative flex min-h-[250px] items-center justify-center md:col-span-7">
                  {/* Back dark slate card */}
                  <div className="animate-float-soft absolute left-0 top-2 flex h-[230px] w-[170px] -rotate-[8deg] flex-col justify-between rounded-[20px] border border-white/15 bg-gradient-to-br from-[#2a3944] to-[#171d24] p-4 shadow-2xl sm:left-4 sm:h-[250px] sm:w-[190px]">
                    <div className="flex justify-end">
                      <Sparkles className="h-4 w-4 text-[#54EFB7]" />
                    </div>
                    <div className="flex h-[125px] items-center justify-center rounded-xl bg-white p-2 shadow-inner">
                      <img
                        src="/assets/paygcc/ill-hero-pay.png"
                        alt="PAYGCC mobile payment illustration showing BENEFIT, Visa, Mastercard, and mada"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <p className="text-[12px] font-semibold tracking-wider text-slate-200">
                      PAYGCC
                    </p>
                  </div>

                  {/* Front metallic-to-purple PAYGCC card */}
                  <div className="animate-float-gentle relative left-14 top-6 flex h-[230px] w-[175px] -rotate-[5deg] flex-col justify-between overflow-hidden rounded-[20px] border border-white/25 bg-gradient-to-br from-[#a1a4ad] via-[#4b4e5a] to-[#23252f] p-4 shadow-[0_24px_50px_rgba(0,0,0,0.55)] sm:left-16 sm:h-[255px] sm:w-[195px]">
                    <div className="absolute inset-y-4 right-0 flex w-[62%] flex-col items-center justify-center gap-3 rounded-l-2xl bg-[#7364FF] p-3 shadow-inner">
                      <PaygccLogo className="h-9 w-auto brightness-0 invert" />
                      <span className="text-[10px] font-semibold tracking-widest text-white/90">
                        0% Extra Fee
                      </span>
                    </div>
                    <Sparkles className="relative z-10 h-4 w-4 text-[#54EFB7]" />
                    <p className="relative z-10 text-[12px] font-semibold tracking-wider text-white">
                      PAYGCC
                    </p>
                  </div>
                </div>

                {/* Right mini text block inside wide card — exact Option 1 copy */}
                <div className="relative z-10 md:col-span-5">
                  <Sparkles className="mb-4 h-6 w-6 text-[#54EFB7]" />
                  <p className="text-[14px] leading-[1.6] text-slate-300">
                    No need to mess around with multiple contracts or fluctuating fees. One contract
                    one service has it all.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenContact('contact')}
                    className="group mt-6 inline-flex items-center gap-2 text-[13.5px] font-medium text-white transition-colors hover:text-[#54EFB7] cursor-pointer"
                  >
                    <span>Discover More</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Narrow Dark Stat Card — exact Option 1 stat & line */}
            <div className="animate-hero-up animate-delay-300 relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-white/10 bg-[#14151c] p-7 lg:col-span-4">
              <div>
                <p className="text-[42px] font-bold leading-none tracking-tight text-white tabular-nums">
                  <CountUpStat rawValue="75%" />
                </p>
                <p className="mt-3 max-w-[230px] text-[13.5px] leading-[1.5] text-slate-400">
                  of Bahrain &amp; GCC startups online businesses are already using PAYGCC to accept
                  secure online payments.
                </p>
              </div>

              <div className="mt-10 flex items-end justify-between">
                <div className="flex -space-x-3">
                  <img
                    src="/assets/paygcc/faeqa-janahi.png"
                    alt="Faeqa Janahi, CEO & Co-Founder, Leenaz Design"
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-[#54EFB7]"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-1.5 ring-2 ring-[#7364FF]">
                    <img
                      src="/assets/paygcc/client-jasmis.png"
                      alt="Jasmi's"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#314655] ring-2 ring-[#54EFB7]">
                    <PaygccLogo className="h-5 w-auto" />
                  </div>
                </div>

                <Sparkles className="h-5 w-5 text-[#54EFB7]" />
              </div>
            </div>
          </div>

          {/* Trusted Enterprise Logo Band — exact Option 1 label & 5 client logos */}
          <div className="mt-14 border-t border-white/10 py-8">
            <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
              <div className="max-w-[210px] text-center lg:text-left">
                <p className="text-[12px] font-semibold text-white">Our customers</p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-slate-400">
                  We Superpower enterprises and startups
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-9 lg:justify-end">
                {PAYGCC_CLIENTS.map((client) => (
                  <div
                    key={client.name}
                    className="flex h-10 items-center justify-center rounded-md bg-white/95 px-3 py-1.5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <img
                      src={client.src}
                      alt={client.name}
                      referrerPolicy="no-referrer"
                      className="h-6 w-auto max-w-[110px] object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          3. WHITE SHINE EDITORIAL SECTION — "PAYGCC in numbers"
             & "Ever-growing range of payment methods" (exact Option 1 copy)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="numbers" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
              <p className="max-w-[240px] text-[13px] leading-[1.55] text-slate-500 md:col-span-3">
                We Superpower enterprises and startups — 75% of Bahrain &amp; GCC startups online
                businesses are already using PAYGCC to accept secure online payments.
              </p>

              <h2
                className="text-[clamp(2.4rem,4.6vw,3.8rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111111] md:col-span-6 md:text-center"
                style={{ fontFamily: 'var(--font-opt2-serif)' }}
              >
                PAYGCC in
                <br />
                numbers
              </h2>

              <div className="md:col-span-3 md:flex md:justify-end">
                <a
                  href="#features"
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
                  <p className="text-[clamp(2rem,3vw,2.65rem)] font-normal tracking-tight text-[#111111] tabular-nums">
                    <CountUpStat rawValue={stat.value} />
                  </p>
                  <p className="text-[11.5px] leading-snug text-slate-500">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Payment methods 2x5 card grid from Option 1 */}
          <div className="mt-20 border-t border-slate-100 pt-16 text-center">
            <Reveal>
              <h2
                className="mx-auto max-w-2xl text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#111111]"
                style={{ fontFamily: 'var(--font-opt2-serif)' }}
              >
                Ever-growing range of payment methods
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-[1.6] text-slate-500">
                PAYGCC invoice system is integrated with all payment gateways in Bahrain powered to
                accept debit &amp; credit cards across the country.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {PAYMENT_METHOD_GRID.map((method, idx) => (
                <Reveal key={method.id} delayMs={idx * 40} direction="scale">
                  <div className="flex h-[74px] items-center justify-center rounded-2xl border border-slate-200/70 bg-white px-4 shadow-[0_6px_20px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#54EFB7]">
                    <PaymentBadgeSvg id={method.id} className="h-8 w-auto max-w-full" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          4. SPLIT 3-CARD FAN SECTION — "Quick & Easy Setup"
             (Exact Option 1 copy & actions in Option 2 fanned layout)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="features" className="overflow-hidden bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            {/* Left: Fanned trio of tilted cards matching Option 2 reference */}
            <Reveal
              direction="left"
              className="relative flex min-h-[380px] items-center justify-center lg:col-span-6"
            >
              {/* Back soft purple card */}
              <div className="animate-float-soft absolute left-[38%] top-2 flex h-[310px] w-[205px] rotate-[16deg] flex-col justify-between rounded-[22px] bg-gradient-to-br from-[#EDE9FE] to-[#CFC7FF] p-5 shadow-xl">
                <span className="text-[11px] font-bold tracking-widest text-[#314655]/80">
                  PAYGCC
                </span>
                <div className="flex items-center justify-between">
                  <div className="h-7 w-9 rounded bg-white/80" />
                  <PaymentBadgeSvg id="visa" className="h-4 w-auto" />
                </div>
              </div>

              {/* Middle mint card */}
              <div className="animate-float-gentle absolute left-[22%] top-6 flex h-[315px] w-[210px] -rotate-[4deg] flex-col justify-between rounded-[22px] bg-gradient-to-br from-[#8FF7D0] to-[#27CE9A] p-5 shadow-2xl">
                <span className="text-[11px] font-bold tracking-widest text-[#114233]">
                  PAYGCC
                </span>
                <div className="flex items-center justify-between">
                  <div className="h-7 w-9 rounded bg-white/75" />
                  <PaymentBadgeSvg id="mastercard" className="h-5 w-auto" />
                </div>
              </div>

              {/* Front dark slate card */}
              <div className="animate-float-soft absolute left-[4%] top-16 flex h-[310px] w-[205px] -rotate-[24deg] flex-col justify-between rounded-[22px] bg-gradient-to-br from-[#314655] to-[#111820] p-5 text-white shadow-[0_26px_55px_rgba(15,23,42,0.35)]">
                <span className="text-[11px] font-bold tracking-widest text-[#54EFB7]">
                  PAYGCC
                </span>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <PaymentBadgeSvg
                      id="benefit"
                      className="h-5 w-auto rounded bg-white px-1 py-0.5"
                    />
                    <CreditCard className="h-5 w-5 text-white/70" />
                  </div>
                  <p className="text-[10px] text-slate-300">Direct Bank Account</p>
                </div>
              </div>
            </Reveal>

            {/* Right: Editorial Serif Heading + exact Option 1 copy */}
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
                  className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#54EFB7] px-6 text-[13px] font-semibold text-[#0a0b0f] transition-all hover:-translate-y-0.5 hover:bg-[#3ee4a9] cursor-pointer"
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
          5. ASYMMETRIC 3-CARD BENTO + FEATURE TRIO
             100% identical Option 1 features, copy & illustrations
      ══════════════════════════════════════════════════════════════════ */}
      <section id="plugins" className="bg-[#F9FAFB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <Reveal>
            <h2
              className="max-w-2xl text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#111111]"
              style={{ fontFamily: 'var(--font-opt2-serif)' }}
            >
              Explore the PAYGCC
              <br />
              payment gateway
            </h2>
          </Reveal>

          {/* Row 1: Exact Option 2 6/3/3 asymmetric bento */}
          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Wide Card 1 — Vibrant PAYGCC Mint with original hot-air balloon */}
            <Reveal className="lg:col-span-6">
              <div className="relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-[#6DF5C4] via-[#54EFB7] to-[#29CF9B] p-8">
                <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
                  <div className="relative z-10 sm:col-span-7">
                    <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0a0b0f]/10">
                      <PaygccLogo className="h-5 w-auto" />
                    </div>
                    <h3 className="text-[22px] font-semibold leading-[1.22] tracking-tight text-[#0d2f24]">
                      One Time Fees, No more expensive percentage per sale
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#0d2f24]/85">
                      No need to mess around with multiple contracts or fluctuating fees. We made
                      things simple by asking you to sign directly with your local bank and we will
                      connect your payment gateway directly with your bank account. One contract one
                      service has it all.
                    </p>
                  </div>

                  <div className="hidden justify-center sm:col-span-5 sm:flex">
                    <img
                      src="/assets/paygcc/ill-balloon.png"
                      alt="One Time Fees hot air balloon illustration"
                      referrerPolicy="no-referrer"
                      className="animate-float-gentle h-[215px] w-auto object-contain drop-shadow-xl"
                    />
                  </div>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenContact('contact')}
                    className="inline-flex h-[40px] items-center justify-center rounded-full bg-[#0a0b0f] px-6 text-[12.5px] font-semibold text-white transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    Learn more
                  </button>
                  <span className="rounded-full bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold text-[#314655]">
                    0% Extra Fee · Direct to Bank
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Tall Card 2 — Soft mint tint with original mint phone illustration */}
            <Reveal delayMs={90} className="lg:col-span-3">
              <div className="flex h-full min-h-[400px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#EEFBF5] p-6">
                <p className="text-[15px] font-semibold leading-snug text-[#111111]">
                  Upgraded Checkout Experience
                </p>
                <div className="my-4 flex justify-center">
                  <img
                    src="/assets/paygcc/ill-phone-solution.png"
                    alt="Online Business Payment Solution phone illustration with PrestaShop, Magento, OpenCart, Shopify, and WooCommerce"
                    referrerPolicy="no-referrer"
                    className="animate-float-soft h-[195px] w-auto object-contain drop-shadow-md"
                  />
                </div>
                <p className="text-[12.5px] leading-relaxed text-slate-600">
                  PAYGCC ensures that your site is equipped for preparing payments at all times that
                  permits your clients to pay anywhere and anytime.
                </p>
              </div>
            </Reveal>

            {/* Tall Card 3 — Soft purple tint with original hand-with-phone illustration */}
            <Reveal delayMs={160} className="lg:col-span-3">
              <div className="flex h-full min-h-[400px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#F3F1FF] p-6">
                <p className="text-[15px] font-semibold leading-snug text-[#111111]">
                  Alternative Financing
                </p>
                <div className="my-4 flex items-center justify-center rounded-2xl bg-white p-3 shadow-sm">
                  <img
                    src="/assets/paygcc/ill-hero-pay.png"
                    alt="PAYGCC mobile payment illustration showing BENEFIT, Visa, Mastercard, and mada"
                    referrerPolicy="no-referrer"
                    className="h-[140px] w-auto object-contain"
                  />
                </div>
                <p className="text-[12.5px] leading-relaxed text-slate-600">
                  Offer your customers the chance to buy now and pay later through PAYGCC special
                  financing feature.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Row 2: 3 matching editorial cards carrying remaining Option 1 feature copy verbatim */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-[26px] border border-slate-200/70 bg-white p-7">
                <div>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#54EFB7]/25 text-[#1CB98A]">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#111111]">Secure</h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600">
                    We ensure that your data remains completely private and secure. PAYGCC connects
                    directly with all payment gateways in Bahrain to protect debit and credit card
                    transactions across the country.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenContact('contact')}
                  className="mt-6 self-start text-[13px] font-semibold text-[#1FB98B] hover:text-[#7364FF] cursor-pointer"
                >
                  Learn more →
                </button>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-[26px] bg-[#EEFBF5] p-7">
                <div>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1CB98A] shadow-xs">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#111111]">
                    Multiple ways to integrate
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600">
                    Integrate PAYGCC Payment Gateway easily into Joomla, Magento, Custom API ERP,
                    Opencart, WordPress, WooCommerce, Shopify, or PrestaShop.
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PLUGIN_LIST.map((plugin) => (
                    <span
                      key={plugin}
                      className="flex h-9 items-center justify-center rounded-lg bg-white px-2 text-[10.5px] font-semibold text-[#314655] shadow-xs"
                    >
                      {plugin}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={150} className="lg:col-span-3">
              <div className="flex h-full flex-col justify-between rounded-[26px] bg-[#F3F1FF] p-7 space-y-5">
                <div>
                  <p className="text-[12.5px] font-bold text-[#7364FF]">Easy</p>
                  <p className="mt-1 text-[13px] leading-snug text-slate-600">
                    Instant online registration for free.
                  </p>
                </div>
                <div className="border-t border-[#7364FF]/15 pt-4">
                  <p className="text-[12.5px] font-bold text-[#1CB98A]">Secure</p>
                  <p className="mt-1 text-[13px] leading-snug text-slate-600">
                    Data stays private and protected.
                  </p>
                </div>
                <div className="border-t border-[#7364FF]/15 pt-4">
                  <p className="text-[12.5px] font-bold text-[#7364FF]">Convenient</p>
                  <p className="mt-1 text-[13px] leading-snug text-slate-600">
                    Collect fees &amp; manage records anywhere.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          6. EDITORIAL ABOUT & TESTIMONIALS — exact Option 1 copy verbatim
      ══════════════════════════════════════════════════════════════════ */}
      <section id="about" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left column: What people think + Faeqa Janahi real portrait & quote */}
            <Reveal className="lg:col-span-4">
              <p className="text-[12px] font-semibold text-slate-500">What people think</p>
              <p className="mt-1 text-[12px] text-slate-400">
                Customers, partners, and business owners using PAYGCC
              </p>

              <div className="mt-6 flex items-center gap-3.5">
                <img
                  src="/assets/paygcc/faeqa-janahi.png"
                  alt="Faeqa Janahi, CEO & Co-Founder, Leenaz Design"
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-2xl object-cover object-top ring-2 ring-[#54EFB7]/60"
                />
                <div>
                  <p className="text-[14.5px] font-semibold text-[#111111]">Faeqa Janahi</p>
                  <p className="text-[12px] text-slate-500">CEO &amp; Co-Founder, Leenaz Design</p>
                </div>
              </div>
              <p className="mt-5 max-w-[270px] text-[13.5px] italic leading-relaxed text-slate-600">
                “Setting up services with paygcc is a fast and easy process, directly with your
                Bank accounts.”
              </p>
            </Reveal>

            {/* Right column: About PAYGCC Invoicing + giant figure + 2 remaining testimonials */}
            <Reveal delayMs={100} className="lg:col-span-8">
              <h2
                className="text-[clamp(1.75rem,3vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#111111]"
                style={{ fontFamily: 'var(--font-opt2-serif)' }}
              >
                About PAYGCC Invoicing
              </h2>
              <p className="mt-5 text-[clamp(1.15rem,1.9vw,1.5rem)] font-medium leading-[1.45] tracking-[-0.015em] text-[#111111]">
                PAYGCC is an online invoicing system for businesses to manage their payments by
                sending links to their clients via SMS &amp; EMAIL. Parents and schools can
                instantly register online, pay or collect school fees from anywhere &amp; manage
                records easily.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-slate-200 pt-9">
                <p className="text-[clamp(3.2rem,5.5vw,4.5rem)] font-semibold leading-none tracking-[-0.03em] text-[#111111] tabular-nums">
                  <CountUpStat rawValue="75%" />
                </p>
                <p className="max-w-[220px] text-[13px] leading-snug text-slate-500">
                  Bahrain &amp; GCC Startups
                  <br />
                  One contract one service has it all.
                </p>
              </div>

              {/* Remaining 2 exact Option 1 testimonial cards */}
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <article className="flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-[#F9FAFB] p-6">
                  <p className="text-[13.5px] leading-relaxed text-slate-700">
                    “Thanks <span className="font-semibold text-[#1CB98A]">@Paygcc</span> for being
                    super-awesome! Best Solution to Simplify Online Transactions.”
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1DA1F2]/10 text-[#1DA1F2]">
                      <Twitter className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#111111]">@Paygcc</p>
                      <p className="text-[11px] text-slate-500">Customer Mention</p>
                    </div>
                  </div>
                </article>

                <article className="flex flex-col justify-between rounded-[20px] border border-slate-200/80 bg-[#F9FAFB] p-6">
                  <p className="text-[13.5px] leading-relaxed text-slate-700">
                    “One contract one service has it all. Sign directly with your local bank and
                    connect your payment gateway directly with your bank account.”
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#54EFB7]/25">
                      <PaygccLogo className="h-5 w-auto" />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#111111]">PAYGCC Bahrain</p>
                      <p className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                        <MessageSquare className="h-3 w-3 text-[#1CB98A]" />
                        +973 17404 977
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          7. FAQ ACCORDION — Exact reference hairline layout & +/- icons
             using Option 1 PAYGCC_FAQS content verbatim
      ══════════════════════════════════════════════════════════════════ */}
      <section id="faq" className="bg-white py-20 lg:py-24">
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
          8. GRADIENT CALLOUT BANNER — exact Option 1 CTA text inside
             Option 2 mint-to-purple gradient card
      ══════════════════════════════════════════════════════════════════ */}
      <section id="contact-cta" className="bg-white pb-20 pt-16">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
          <Reveal direction="scale">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#6DF5C4] via-[#54EFB7] to-[#D4CEFF] px-8 py-14 sm:px-14 sm:py-16">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="relative z-10 lg:col-span-7">
                  <h2
                    className="text-[clamp(2.1rem,3.8vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#0a0b0f]"
                    style={{ fontFamily: 'var(--font-opt2-serif)' }}
                  >
                    Ready to put our numbers to the test?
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
                      className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#0a0b0f]/25 bg-white/35 px-5 text-[11px] font-bold tracking-wide text-[#0a0b0f] backdrop-blur-xs transition-colors hover:bg-white/65"
                    >
                      GOT A QUESTION? GIVE US A CALL ON +973 17 404 977
                    </a>
                  </div>
                </div>

                {/* Tilted dual cards matching reference banner right side */}
                <div className="relative flex min-h-[210px] items-center justify-center lg:col-span-5">
                  <div className="animate-float-soft absolute right-8 top-10 h-[150px] w-[230px] rotate-[-14deg] rounded-[18px] bg-gradient-to-br from-[#7364FF] to-[#4F41D4] p-4 shadow-2xl">
                    <p className="text-[11px] font-bold tracking-widest text-white/85">
                      PAYGCC · 0%
                    </p>
                  </div>
                  <div className="animate-float-gentle relative -top-4 left-6 flex h-[150px] w-[230px] rotate-[16deg] flex-col justify-between rounded-[18px] bg-gradient-to-br from-[#314655] to-[#0a0b0f] p-5 text-white shadow-2xl">
                    <PaygccLogo className="h-6 w-auto" />
                    <div className="flex items-center justify-between text-[10px] text-slate-300">
                      <span>Direct Bank Account</span>
                      <span className="text-[#54EFB7]">Kingdom of Bahrain</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
