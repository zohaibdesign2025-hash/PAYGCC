import { MessageSquare, Twitter } from 'lucide-react';
import { PaygccLogo } from './BrandAssets';
import { Reveal } from './MotionPrimitives';

/**
 * Mirrors Telr's exact "What people think" 3-card testimonial band
 * using PAYGCC's REAL extracted portrait of Faeqa Janahi and original quotes.
 */
export function Testimonials() {
  return (
    <section className="mt-16 bg-[#F7F8F7] py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal className="text-center">
          <h2 className="telr-heading text-[clamp(1.9rem,3vw,2.6rem)] text-[#222222]">
            What people think
          </h2>
          <p className="mt-2 font-display text-[13.5px] text-[#7C8690]">
            Customers, partners, and business owners using PAYGCC
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Real extracted portrait + exact quote from old PAYGCC site */}
          <Reveal delayMs={0} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-[14px] border border-slate-100 bg-white p-7 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)]">
              <p className="text-[13.5px] leading-[1.7] text-[#5c6670]">
                “Setting up services with paygcc is a fast and easy process, directly with your Bank
                accounts.”
              </p>
              <div className="mt-8 flex items-center gap-3.5">
                <img
                  src="/assets/paygcc/faeqa-janahi.png"
                  alt="Faeqa Janahi, CEO & Co-Founder, Leenaz Design"
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-[#54EFB7]/60"
                />
                <div>
                  <p className="font-display text-[15px] font-bold text-[#111111]">Faeqa Janahi</p>
                  <p className="text-[11.5px] text-[#7C8690]">CEO &amp; Co-Founder, Leenaz Design</p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Card 2: Exact social mention quote from old PAYGCC site */}
          <Reveal delayMs={100} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-[14px] border border-slate-100 bg-white p-7 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)]">
              <p className="text-[13.5px] leading-[1.7] text-[#5c6670]">
                “Thanks <span className="font-semibold text-[#1CB98A]">@Paygcc</span> for being
                super-awesome! Best Solution to Simplify Online Transactions.”
              </p>
              <div className="mt-8 flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1DA1F2]/10 text-[#1DA1F2]">
                  <Twitter className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-[15px] font-bold text-[#111111]">@Paygcc</p>
                  <p className="text-[11.5px] text-[#7C8690]">Customer Mention</p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Card 3: Core direct bank value highlight */}
          <Reveal delayMs={200} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-[14px] border border-slate-100 bg-white p-7 shadow-[0_8px_28px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)]">
              <p className="text-[13.5px] leading-[1.7] text-[#5c6670]">
                “One contract one service has it all. Sign directly with your local bank and connect
                your payment gateway directly with your bank account.”
              </p>
              <div className="mt-8 flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#54EFB7]/20">
                  <PaygccLogo className="h-6 w-auto" />
                </div>
                <div>
                  <p className="font-display text-[15px] font-bold text-[#111111]">PAYGCC Bahrain</p>
                  <p className="text-[11.5px] text-[#7C8690]">
                    <span className="inline-flex items-center gap-1">
                      <MessageSquare className="h-3 w-3 text-[#1CB98A]" />
                      +973 17404 977
                    </span>
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
