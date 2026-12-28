import { useRef } from 'react';
import { ArrowLeft, ArrowRight, CreditCard, Layers, Lock, Mail, Shield } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

interface ExploreCarouselProps {
  onOpenContact: (mode?: 'contact' | 'trial') => void;
}

const EXPLORE_CARDS = [
  {
    title: 'Online Invoicing',
    desc: 'Send payment links to clients via SMS & EMAIL and manage school fees or business records from anywhere.',
    icon: Mail,
    accent: 'from-[#54EFB7]/50 to-[#27CE9A]/80',
    snippet: 'paygcc.com/inv/4092 · SMS & Email',
  },
  {
    title: 'One Time Fees',
    desc: 'No need to mess around with multiple contracts or fluctuating fees. One contract one service has it all.',
    icon: Lock,
    accent: 'from-[#F3F1FF] to-[#E0D9FF]',
    snippet: '0% extra percentage per sale',
    image: '/assets/paygcc/ill-balloon.png',
  },
  {
    title: 'Secure Gateway',
    desc: 'We ensure that your data remains completely private and secure, connected directly to local Bahrain banks.',
    icon: Shield,
    accent: 'from-[#7364FF]/25 to-[#54EFB7]/60',
    snippet: 'Encrypted direct bank transfer',
  },
  {
    title: 'Alternative Financing',
    desc: 'Offer your customers the chance to buy now and pay later through PAYGCC special financing feature.',
    icon: CreditCard,
    accent: 'from-[#7364FF]/35 to-[#7364FF]/15',
    snippet: '4 monthly installments · BNPL',
  },
  {
    title: 'E-Commerce Plugins',
    desc: 'Ready integrations for Shopify, WooCommerce, Magento, OpenCart, PrestaShop, WordPress, Joomla & API ERP.',
    icon: Layers,
    accent: 'from-[#27CE9A]/45 to-[#54EFB7]/70',
    snippet: 'Plug & play · Zero downtime',
  },
];

export function ExploreCarousel({ onOpenContact }: ExploreCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir === 'next' ? 380 : -380,
      behavior: 'smooth',
    });
  };

  return (
    <section className="overflow-hidden bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="telr-heading text-[clamp(2.1rem,3.6vw,2.9rem)] leading-[1.15] text-[#111111]">
            Explore the PAYGCC payment gateway
          </h2>

          {/* Exact Telr circular arrow controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              aria-label="Scroll left"
              onClick={() => scrollByCard('prev')}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#222222] shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-[#26C896] hover:text-[#1CB98A] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll right"
              onClick={() => scrollByCard('next')}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#222222] shadow-sm transition-all duration-200 hover:translate-x-0.5 hover:border-[#26C896] hover:text-[#1CB98A] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        <Reveal delayMs={120}>
          <div
            ref={trackRef}
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          >
            {EXPLORE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="group flex w-[275px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-slate-200/70 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(15,23,42,0.09)] sm:w-[340px] lg:w-[370px]"
                >
                  <div
                    className={`flex h-[190px] items-center justify-center overflow-hidden bg-gradient-to-br ${card.accent} p-6`}
                  >
                    {card.image ? (
                      <img
                        src={card.image}
                        alt={card.title}
                        referrerPolicy="no-referrer"
                        className="h-[145px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex w-full max-w-[240px] flex-col items-center rounded-2xl bg-white p-5 text-center shadow-[0_12px_28px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:scale-[1.03]">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#54EFB7]/25 text-[#1CB98A]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <p className="mt-3 font-display text-[12px] font-semibold text-[#314655]">
                          {card.snippet}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="telr-heading text-[26px] leading-[1.2] text-[#111111]">
                        {card.title}
                      </h3>
                      <p className="telr-body mt-3 text-[14px] leading-[1.65]">{card.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenContact('contact')}
                      className="mt-6 self-start font-display text-[14.5px] font-normal text-[#1FB98B] transition-colors hover:text-[#7364FF] cursor-pointer"
                    >
                      Learn more
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
