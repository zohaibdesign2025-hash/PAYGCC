import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PAYGCC_FAQS } from '../data/paygccContent';
import { Reveal } from './MotionPrimitives';

interface FaqAndReadyCtaProps {
  onOpenContact: (mode?: 'contact' | 'trial') => void;
}

export function FaqAndReadyCta({ onOpenContact }: FaqAndReadyCtaProps) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      {/* Clean compact FAQ section with smooth CSS grid accordion animation */}
      <section id="faq" className="bg-[#F7F8F7] py-16 lg:py-20">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Reveal className="text-center">
            <h2 className="telr-heading text-[clamp(1.75rem,2.6vw,2.2rem)] text-[#222222]">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="mt-10 divide-y divide-slate-200 rounded-[14px] border border-slate-200/80 bg-white">
              {PAYGCC_FAQS.map((item, i) => {
                const isOpen = openIdx === i;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-[14.5px] font-semibold text-[#222222] transition-colors hover:bg-slate-50/70 cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#1FB98B] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div className="accordion-content" data-open={isOpen}>
                      <div className="accordion-inner">
                        <p className="px-6 pb-5 text-[13.5px] leading-[1.7] text-[#5c6670]">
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

      {/* PAYGCC original "Ready to put our numbers to the test?" CTA banner */}
      <section id="contact-cta" className="bg-[#EAEEF1] py-14 lg:py-16">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <Reveal direction="scale">
            <div className="rounded-xl bg-white px-6 py-10 text-center shadow-[0_8px_28px_rgba(15,23,42,0.04)] sm:px-12">
              <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold text-[#111827]">
                Ready to put our numbers to the test?
              </h2>
              <button
                type="button"
                onClick={() => onOpenContact('trial')}
                className="mt-5 inline-flex h-[44px] items-center justify-center rounded-[5px] bg-[#7364FF] px-9 font-display text-[12.5px] font-bold tracking-wider text-white shadow-[0_8px_20px_rgba(115,100,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5C4DF0] cursor-pointer"
              >
                TRY FOR FREE
              </button>
              <p className="mt-5 font-display text-[11px] font-bold tracking-wide text-[#314655] underline underline-offset-4">
                <a href="tel:+97317404977" className="transition-colors hover:text-[#1CB98A]">
                  GOT A QUESTION? GIVE US A CALL ON +973 17 404 977
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
