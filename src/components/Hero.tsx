import { useState } from 'react';
import { PaymentBadgeSvg } from './BrandAssets';

interface HeroProps {
  onOpenContact: (mode?: 'contact' | 'trial') => void;
}

type HeroRail = 'mastercard' | 'visa' | 'benefit' | 'mada';

export function Hero({ onOpenContact }: HeroProps) {
  const [selectedRail, setSelectedRail] = useState<HeroRail>('mastercard');
  const [cardNumber, setCardNumber] = useState('5412 - 7500 - 3455 - 3456');
  const [expiry, setExpiry] = useState('12/25');
  const [cvv, setCvv] = useState('123');

  return (
    <section id="top" className="relative overflow-hidden bg-white pb-20 pt-14 lg:pb-28 lg:pt-20">
      {/* Signature Telr diagonal folded accent band in PAYGCC's exact Mint gradient */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 480"
        fill="none"
        className="animate-hero-band pointer-events-none absolute -right-10 -top-6 hidden h-[520px] w-[540px] lg:block"
      >
        <defs>
          <linearGradient id="paygccHeroBand" x1="120" y1="0" x2="540" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#54EFB7" />
            <stop offset="100%" stopColor="#1DB889" />
          </linearGradient>
        </defs>
        <path
          d="M90 0H600V310L480 410C445 438 395 433 367 398L72 34C64 24 72 0 90 0Z"
          fill="url(#paygccHeroBand)"
        />
        {/* Subtle fold accent echoing PAYGCC purple */}
        <path
          d="M367 398C395 433 445 438 480 410L600 310V250L367 398Z"
          fill="#7364FF"
          opacity="0.16"
        />
      </svg>

      {/* Soft curved backdrop ribbon at lower right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 right-0 h-44 bg-gradient-to-t from-[#EAEEF1]/35 to-transparent"
      />

      <div className="relative mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Hero Copy Column (exact Telr visual hierarchy with PAYGCC copy & colors) */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <h1 className="animate-hero-up font-display text-[clamp(2.4rem,4.3vw,3.55rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#1FB98B]">
              The Latest Solution
              <br />
              to Simplify Online
              <br />
              Transactions
            </h1>

            <p className="animate-hero-up animate-delay-100 mx-auto mt-6 max-w-md font-display text-[17px] font-normal leading-[1.6] text-[#5c6670] lg:mx-0">
              We take your business to a new level of convenience when accepting payments online.
            </p>

            {/* Exact Telr dual CTA button pair using PAYGCC white/bordered + Purple #7364FF */}
            <div className="animate-hero-up animate-delay-200 mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              <a
                href="#features"
                className="inline-flex h-[46px] min-w-[162px] items-center justify-center rounded-[5px] border border-slate-200 bg-white px-7 font-display text-[13.5px] font-semibold text-[#222222] shadow-[0_6px_18px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#26C896] hover:text-[#1CB98A]"
              >
                Learn More
              </a>
              <button
                type="button"
                onClick={() => onOpenContact('contact')}
                className="inline-flex h-[46px] min-w-[162px] items-center justify-center rounded-[5px] bg-[#7364FF] px-7 font-display text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(115,100,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5E4FE8] cursor-pointer"
              >
                Discover More
              </button>
            </div>
          </div>

          {/* Right Floating Payment Card Mockup (exact Telr hero card layout!) */}
          <div className="animate-hero-up animate-delay-300 flex justify-center lg:col-span-6 lg:justify-end">
            <div className="animate-float-soft w-full max-w-[440px] rounded-[26px] border border-slate-100 bg-white p-6 shadow-[0_24px_65px_rgba(15,23,42,0.12)] sm:p-7">
              {/* Payment Methods Selector Box */}
              <div className="rounded-[18px] bg-[#F7F8F9] p-4 sm:p-5">
                <p className="mb-3 font-display text-[13px] font-medium text-[#7C8690]">
                  Payment Methods
                </p>
                <div className="grid grid-cols-4 gap-2.5">
                  {(['mastercard', 'visa', 'benefit', 'mada'] as HeroRail[]).map((rail) => {
                    const active = selectedRail === rail;
                    return (
                      <button
                        key={rail}
                        type="button"
                        onClick={() => setSelectedRail(rail)}
                        aria-label={`Select ${rail}`}
                        className={`flex h-[44px] items-center justify-center rounded-[10px] bg-white px-1.5 shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition-all cursor-pointer ${
                          active
                            ? 'ring-2 ring-[#26C896]'
                            : 'ring-1 ring-slate-100 hover:ring-slate-300'
                        }`}
                      >
                        <PaymentBadgeSvg id={rail} className="h-5 w-auto" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Card Number Input Box */}
              <div className="mt-4 rounded-[18px] bg-[#F7F8F9] p-4 sm:px-5 sm:py-4">
                <label
                  htmlFor="hero-card-number"
                  className="mb-2 block font-display text-[13px] font-medium text-[#7C8690]"
                >
                  Card Number
                </label>
                <div className="flex items-center justify-between gap-2 rounded-[12px] bg-white px-3.5 py-2.5 shadow-[0_3px_10px_rgba(15,23,42,0.04)]">
                  <input
                    id="hero-card-number"
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full min-w-0 bg-transparent font-display text-[13.5px] font-medium tracking-wide text-[#475569] outline-none"
                  />
                  <PaymentBadgeSvg id={selectedRail} className="h-5 w-auto shrink-0" />
                </div>
              </div>

              {/* Expiry + CVV 2-column Boxes */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-[18px] bg-[#F7F8F9] p-4">
                  <label
                    htmlFor="hero-expiry"
                    className="mb-2 block font-display text-[13px] font-medium text-[#7C8690]"
                  >
                    Expiry
                  </label>
                  <div className="rounded-[12px] bg-white px-3.5 py-2.5 shadow-[0_3px_10px_rgba(15,23,42,0.04)]">
                    <input
                      id="hero-expiry"
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="w-full bg-transparent font-display text-[13.5px] font-medium text-[#475569] outline-none"
                    />
                  </div>
                </div>
                <div className="rounded-[18px] bg-[#F7F8F9] p-4">
                  <label
                    htmlFor="hero-cvv"
                    className="mb-2 block font-display text-[13px] font-medium text-[#7C8690]"
                  >
                    CVV
                  </label>
                  <div className="rounded-[12px] bg-white px-3.5 py-2.5 shadow-[0_3px_10px_rgba(15,23,42,0.04)]">
                    <input
                      id="hero-cvv"
                      type="text"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      className="w-full bg-transparent font-display text-[13.5px] font-medium text-[#475569] outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
