import { ArrowDown } from 'lucide-react';
import { PaymentBadgeSvg } from './BrandAssets';
import { CountUpStat, Reveal } from './MotionPrimitives';
import { PAYGCC_CLIENTS, PAYGCC_STATS, PAYMENT_METHOD_GRID } from '../data/paygccContent';

export function ClientsAndNumbers() {
  return (
    <>
      {/* Exact Telr "Our customers" strip using PAYGCC's 5 real extracted logos */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1220px] px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="telr-heading text-[clamp(1.75rem,2.4vw,2rem)] text-[#111111]">
              Our customers
            </h2>
            <p className="telr-body mx-auto mt-2.5 max-w-2xl text-[15px] leading-[1.6]">
              We Superpower enterprises and startups — 75% of Bahrain &amp; GCC startups online businesses
              are already using PAYGCC to accept secure online payments.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {PAYGCC_CLIENTS.map((client, idx) => (
              <Reveal key={client.name} delayMs={idx * 70}>
                <div className="flex h-16 items-center justify-center px-3 transition-transform duration-200 hover:-translate-y-1">
                  <img
                    src={client.src}
                    alt={client.name}
                    referrerPolicy="no-referrer"
                    className={client.imgClass}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Exact Telr "PAYGCC in numbers" light gray full-width band with live CountUpStat */}
      <section className="bg-[#F7F8F7] py-16 lg:py-20">
        <div className="mx-auto max-w-[1140px] px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="telr-heading text-[clamp(1.75rem,2.4vw,2rem)] text-[#111111]">
              PAYGCC in numbers
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {PAYGCC_STATS.map((stat, idx) => (
              <Reveal key={stat.label} delayMs={idx * 80}>
                <p className="font-display text-[clamp(2.5rem,3.8vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#1FB98B]">
                  <CountUpStat rawValue={stat.value} />
                </p>
                <p className="telr-body mt-3 text-[16px] text-[#222222]">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Exact Telr "Ever-growing range of payment methods" 2x5 card grid */}
      <section className="bg-white pb-16 pt-20 lg:pb-20 lg:pt-24">
        <div className="mx-auto max-w-[1040px] px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="telr-heading mx-auto max-w-3xl text-[clamp(2.1rem,3.5vw,3rem)] leading-[1.18] text-[#111111]">
              Ever-growing range of payment methods
            </h2>
            <p className="telr-body mx-auto mt-4 max-w-xl text-[15.5px] leading-[1.6]">
              PAYGCC invoice system is integrated with all payment gateways in Bahrain powered to
              accept debit &amp; credit cards across the country.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {PAYMENT_METHOD_GRID.map((method, idx) => (
              <Reveal key={method.id} delayMs={idx * 45} direction="scale">
                <div className="flex h-[74px] items-center justify-center rounded-[10px] border border-slate-100 bg-white px-4 shadow-[0_6px_22px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(15,23,42,0.09)]">
                  <PaymentBadgeSvg id={method.id} className="h-8 w-auto max-w-full" />
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={150}>
            <a
              href="#features"
              className="group mt-14 inline-flex flex-col items-center gap-2 font-display text-[22px] font-light tracking-[-0.01em] text-[#1FB98B] transition-colors hover:text-[#7364FF]"
            >
              <span>Explore the PAYGCC payment gateway</span>
              <ArrowDown className="h-5 w-5 transition-transform duration-200 group-hover:translate-y-1" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
