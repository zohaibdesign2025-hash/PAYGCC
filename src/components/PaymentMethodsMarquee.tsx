import { PaymentBadgeSvg } from './BrandAssets';
import { PAYMENT_METHOD_GRID } from '../data/paygccContent';

interface PaymentMethodsMarqueeProps {
  variant?: 'rounded' | 'card';
}

const ROW_ONE = PAYMENT_METHOD_GRID.slice(0, 5);
const ROW_TWO = PAYMENT_METHOD_GRID.slice(5, 10);

/**
 * Infinite two-row payment method marquee:
 * - Row 1 scrolls horizontally from right to left.
 * - Row 2 scrolls horizontally from left to right.
 * Pauses cleanly on hover and respects prefers-reduced-motion globally.
 */
export function PaymentMethodsMarquee({ variant = 'rounded' }: PaymentMethodsMarqueeProps) {
  const cardClasses =
    variant === 'card'
      ? 'flex h-[66px] w-[160px] shrink-0 items-center justify-center rounded-[10px] border border-slate-100 bg-white px-4 shadow-[0_6px_22px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.09)] sm:h-[74px] sm:w-[196px]'
      : 'flex h-[64px] w-[158px] shrink-0 items-center justify-center rounded-2xl border border-slate-200/70 bg-white px-4 shadow-[0_6px_20px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#54EFB7] sm:h-[72px] sm:w-[196px]';

  // Repeat 4x per half-track (total 8x? No, 2 copies inside each half => 4 total per track)
  // so the row stays filled even on ultrawide displays while shifting exactly -50%.
  const rowOneLoop = [...ROW_ONE, ...ROW_ONE, ...ROW_ONE, ...ROW_ONE];
  const rowTwoLoop = [...ROW_TWO, ...ROW_TWO, ...ROW_TWO, ...ROW_TWO];

  return (
    <div className="space-y-4 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] sm:space-y-5">
      {/* Row 1 — Right to Left */}
      <div className="group flex w-full overflow-hidden">
        <div className="animate-marquee-left flex w-max gap-3.5 pr-3.5 will-change-transform group-hover:[animation-play-state:paused] sm:gap-4 sm:pr-4">
          {rowOneLoop.map((method, idx) => (
            <div
              key={`r1-${method.id}-${idx}`}
              aria-hidden={idx >= ROW_ONE.length}
              className={cardClasses}
            >
              <PaymentBadgeSvg id={method.id} className="h-7 w-auto max-w-full sm:h-8" />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — Left to Right */}
      <div className="group flex w-full overflow-hidden">
        <div className="animate-marquee-right flex w-max gap-3.5 pr-3.5 will-change-transform group-hover:[animation-play-state:paused] sm:gap-4 sm:pr-4">
          {rowTwoLoop.map((method, idx) => (
            <div
              key={`r2-${method.id}-${idx}`}
              aria-hidden={idx >= ROW_TWO.length}
              className={cardClasses}
            >
              <PaymentBadgeSvg id={method.id} className="h-7 w-auto max-w-full sm:h-8" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
