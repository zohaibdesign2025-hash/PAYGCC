import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PAYGCC_CLIENTS } from '../data/paygccContent';

interface ClientsCarouselProps {
  theme?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Scrollable client logo carousel with interactive navigation arrows
 * and pagination dots underneath, styled for both light and dark sections.
 */
export function ClientsCarousel({ theme = 'light', compact = false }: ClientsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  const isDark = theme === 'dark';

  const scrollToIndex = (index: number) => {
    const count = PAYGCC_CLIENTS.length;
    const next = (index + count) % count;
    setActiveIdx(next);

    const track = trackRef.current;
    const target = itemRefs.current[next];
    if (track && target) {
      const targetLeft =
        target.offsetLeft - track.clientWidth / 2 + target.clientWidth / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="w-full min-w-0">
      {/* Scrollable horizontal logo track */}
      <div
        ref={trackRef}
        className={`no-scrollbar flex snap-x snap-mandatory items-center overflow-x-auto scroll-smooth ${
          compact
            ? 'gap-4 px-1 py-2 sm:gap-6 lg:justify-between'
            : 'gap-6 px-2 py-3 sm:gap-10 lg:justify-between'
        }`}
      >
        {PAYGCC_CLIENTS.map((client, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={client.name}
              type="button"
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              onClick={() => scrollToIndex(idx)}
              aria-label={`Highlight ${client.name}`}
              className={`shrink-0 snap-center transition-all duration-300 cursor-pointer ${
                isDark
                  ? `flex h-11 items-center justify-center rounded-md bg-white/95 px-3.5 py-1.5 shadow-sm ${
                      isActive
                        ? 'scale-105 opacity-100 ring-2 ring-[#54EFB7]'
                        : 'opacity-75 hover:opacity-100'
                    }`
                  : `flex h-16 min-w-[140px] items-center justify-center rounded-xl px-4 ${
                      isActive
                        ? 'scale-105 bg-white opacity-100 shadow-[0_8px_24px_rgba(39,206,154,0.16)] ring-1 ring-[#54EFB7]/60'
                        : 'opacity-70 hover:-translate-y-0.5 hover:opacity-100'
                    }`
              }`}
            >
              <img
                src={client.src}
                alt={client.name}
                referrerPolicy="no-referrer"
                className={
                  isDark ? 'h-6 w-auto max-w-[110px] object-contain' : client.imgClass
                }
              />
            </button>
          );
        })}
      </div>

      {/* Navigation arrows + pagination dots underneath */}
      <div
        className={`mt-4 flex items-center justify-center gap-3 ${
          isDark ? 'lg:justify-center' : ''
        }`}
      >
        <button
          type="button"
          onClick={() => scrollToIndex(activeIdx - 1)}
          aria-label="Previous client"
          className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
            isDark
              ? 'border-white/20 bg-white/5 text-white hover:border-[#54EFB7] hover:text-[#54EFB7]'
              : 'border-slate-200 bg-white text-[#314655] shadow-xs hover:border-[#26C896] hover:text-[#1CB98A]'
          }`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Client logos pagination">
          {PAYGCC_CLIENTS.map((client, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={client.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${client.name}`}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'w-6 bg-[#54EFB7]'
                      : 'w-6 bg-[#27CE9A]'
                    : isDark
                      ? 'w-2 bg-white/30 hover:bg-white/60'
                      : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollToIndex(activeIdx + 1)}
          aria-label="Next client"
          className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
            isDark
              ? 'border-white/20 bg-white/5 text-white hover:border-[#54EFB7] hover:text-[#54EFB7]'
              : 'border-slate-200 bg-white text-[#314655] shadow-xs hover:border-[#26C896] hover:text-[#1CB98A]'
          }`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
