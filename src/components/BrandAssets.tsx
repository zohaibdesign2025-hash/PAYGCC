import React from 'react';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  dark?: boolean;
}

/**
 * Vector recreation of PAYGCC's exact folded mint-green ribbon "P" mark
 * sampled from public/assets/paygcc/logo-p.png
 */
export function PaygccLogo({ className = 'h-9', showWordmark = false, dark = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 44 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pgTopGrad" x1="0" y1="0" x2="40" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#54EFB7" />
            <stop offset="100%" stopColor="#26C896" />
          </linearGradient>
          <linearGradient id="pgBotGrad" x1="6" y1="22" x2="36" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#54EFB7" />
            <stop offset="100%" stopColor="#1DB385" />
          </linearGradient>
        </defs>
        {/* Top folded ribbon forming top & right loop of P */}
        <path
          d="M2 2H26C36 2 42 8.5 42 17.5C42 26.5 36 33 25.5 33H14.5C11.5 33 10.5 34.5 10.5 37.5V46L2 38V34C2 26 7.5 22 15.5 22H25C29.5 22 32 19.8 32 16.5C32 13.2 29.5 11.2 25 11.2H12.5L2 2Z"
          fill="url(#pgTopGrad)"
        />
        {/* Subtle fold shadow on inner turn */}
        <path
          d="M2 34C2 26 7.5 22 15.5 22H25C29.5 22 32 19.8 32 16.5L42 17.5C42 26.5 36 33 25.5 33H14.5C11.5 33 10.5 34.5 10.5 37.5V46L2 38V34Z"
          fill="url(#pgBotGrad)"
          opacity="0.95"
        />
        <path
          d="M25 11.2C29.5 11.2 32 13.2 32 16.5C32 18.8 30.8 20.5 28.4 21.4L34.5 29.8C39.2 26.8 42 22.8 42 17.5C42 13.8 40.5 10.2 37.5 7.4L25 11.2Z"
          fill="#169D73"
          opacity="0.22"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display text-xl font-bold tracking-tight ${
            dark ? 'text-white' : 'text-[#1FB98B]'
          }`}
        >
          PAYGCC
        </span>
      )}
    </span>
  );
}

/** Crisp SVG payment brand marks used in Hero, Payment Grid & Footer */
export function PaymentBadgeSvg({
  id,
  className = 'h-7',
}: {
  id:
    | 'benefit'
    | 'visa'
    | 'visa-debit'
    | 'mastercard'
    | 'mada'
    | 'knet'
    | 'amex'
    | 'jcb'
    | 'bnpl'
    | 'sms';
  className?: string;
}) {
  switch (id) {
    case 'visa':
      return (
        <svg viewBox="0 0 80 28" className={className} aria-label="Visa">
          <text
            x="40"
            y="21"
            textAnchor="middle"
            fill="#1A1F71"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="22"
            letterSpacing="0.5"
          >
            VISA
          </text>
          <path d="M12 6.5L21 6.5L18.5 12L12 6.5Z" fill="#F7B600" />
        </svg>
      );
    case 'visa-debit':
      return (
        <svg viewBox="0 0 90 36" className={className} aria-label="Visa Debit">
          <text
            x="45"
            y="20"
            textAnchor="middle"
            fill="#1A1F71"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="20"
          >
            VISA
          </text>
          <text
            x="45"
            y="32"
            textAnchor="middle"
            fill="#4B5563"
            fontFamily="Montserrat, sans-serif"
            fontWeight="600"
            fontStyle="italic"
            fontSize="9.5"
            letterSpacing="1.2"
          >
            DEBIT
          </text>
        </svg>
      );
    case 'mastercard':
      return (
        <svg viewBox="0 0 70 42" className={className} aria-label="Mastercard">
          <circle cx="26" cy="18" r="13" fill="#EB001B" />
          <circle cx="44" cy="18" r="13" fill="#F79E1B" />
          <path
            d="M35 8.1A13 13 0 0 1 35 27.9A13 13 0 0 1 35 8.1Z"
            fill="#FF5F00"
          />
          <text
            x="35"
            y="39"
            textAnchor="middle"
            fill="#1F2937"
            fontFamily="Montserrat, sans-serif"
            fontWeight="600"
            fontSize="7.5"
          >
            mastercard
          </text>
        </svg>
      );
    case 'benefit':
      return (
        <svg viewBox="0 0 96 42" className={className} aria-label="BENEFIT">
          <g transform="translate(8, 3)">
            <rect x="0" y="0" width="28" height="36" rx="4" fill="#FFFFFF" stroke="#D71920" strokeWidth="1.5" />
            <text x="14" y="10" textAnchor="middle" fill="#1F2937" fontSize="6.5" fontWeight="700">
              بنفت
            </text>
            <path d="M14 13L22 21L14 29L6 21Z" fill="#D71920" />
            <text x="14" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontStyle="italic">
              b
            </text>
            <text x="14" y="34" textAnchor="middle" fill="#1F2937" fontSize="4.6" fontWeight="700" letterSpacing="0.4">
              BENEFIT
            </text>
          </g>
          <text
            x="64"
            y="26"
            textAnchor="middle"
            fill="#D71920"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontSize="12.5"
            letterSpacing="0.5"
          >
            BENEFIT
          </text>
        </svg>
      );
    case 'mada':
      return (
        <svg viewBox="0 0 96 36" className={className} aria-label="mada">
          <rect x="8" y="6" width="32" height="10" rx="1.5" fill="#009EE0" />
          <rect x="8" y="19" width="32" height="10" rx="1.5" fill="#82BC00" />
          <text x="68" y="16" textAnchor="middle" fill="#1F2937" fontSize="12" fontWeight="700">
            مدى
          </text>
          <text
            x="68"
            y="29"
            textAnchor="middle"
            fill="#374151"
            fontFamily="Montserrat, sans-serif"
            fontWeight="700"
            fontSize="12.5"
          >
            mada
          </text>
        </svg>
      );
    case 'knet':
      return (
        <svg viewBox="0 0 76 42" className={className} aria-label="KNET">
          <rect x="10" y="3" width="56" height="36" rx="4" fill="#1570B8" />
          <text x="38" y="14" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700">
            كي - نت
          </text>
          <path d="M22 18H31V22L38 18H50L38 24L50 30H38L31 26V30H22V18Z" fill="#FFE600" />
          <text
            x="38"
            y="37"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Montserrat, sans-serif"
            fontWeight="700"
            fontSize="7"
            letterSpacing="3"
          >
            KNET
          </text>
        </svg>
      );
    case 'amex':
      return (
        <svg viewBox="0 0 74 42" className={className} aria-label="American Express">
          <rect x="7" y="4" width="60" height="34" rx="4" fill="#006FCF" />
          <text
            x="37"
            y="20"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontSize="9.5"
            letterSpacing="0.5"
          >
            AMERICAN
          </text>
          <text
            x="37"
            y="31"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontSize="9.5"
            letterSpacing="0.8"
          >
            EXPRESS
          </text>
        </svg>
      );
    case 'jcb':
      return (
        <svg viewBox="0 0 68 40" className={className} aria-label="JCB">
          <rect x="8" y="4" width="16" height="32" rx="4" fill="#0E4C96" />
          <rect x="26" y="4" width="16" height="32" rx="4" fill="#E02020" />
          <rect x="44" y="4" width="16" height="32" rx="4" fill="#009E49" />
          <text
            x="16"
            y="25"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontSize="11"
          >
            J
          </text>
          <text
            x="34"
            y="25"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontSize="11"
          >
            C
          </text>
          <text
            x="52"
            y="25"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Montserrat, sans-serif"
            fontWeight="800"
            fontSize="11"
          >
            B
          </text>
        </svg>
      );
    case 'bnpl':
      return (
        <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#7364FF]">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#7364FF]/15 text-[10px] font-extrabold text-[#7364FF]">
            4x
          </span>
          Buy Now Pay Later
        </span>
      );
    case 'sms':
      return (
        <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#18B485]">
          SMS &amp; Email Link
        </span>
      );
  }
}
