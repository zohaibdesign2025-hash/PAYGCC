import { useState, type FormEvent } from 'react';
import { ArrowUp, Check, ChevronRight, Facebook, Linkedin, MessageCircle, Twitter } from 'lucide-react';
import { PaygccLogo, PaymentBadgeSvg } from './BrandAssets';
import { GATEWAY_SOLUTIONS_LINKS, SOLUTIONS_FOR_LINKS } from '../data/paygccContent';

interface FooterProps {
  onOpenContact: (mode?: 'contact' | 'trial') => void;
  onOpenLegal: (key: 'privacy' | 'terms' | 'refund') => void;
}

export function Footer({ onOpenContact, onOpenLegal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Exact Telr dark footer structure colored in PAYGCC's exact #314655 slate */}
      <footer className="bg-[#314655] text-white">
        <div className="mx-auto max-w-[1220px] px-5 py-14 sm:px-8">
          {/* Top row: Logo left + Bahrain badge right (mirrors Telr logo + flag selector) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-8">
            <PaygccLogo className="h-9 w-auto" showWordmark dark />

            <div className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3.5 py-2 text-xs font-medium text-white">
              <span
                aria-hidden="true"
                className="inline-block h-3 w-4 rounded-[2px] bg-[#CE1126] shadow-[inset_4px_0_0_#FFFFFF]"
              />
              <span>Bahrain · +973 17 404 977</span>
            </div>
          </div>

          {/* 4-column content grid mirroring Telr footer + PAYGCC newsletter */}
          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Contact Us */}
            <div>
              <h3 className="font-display text-[12px] font-semibold tracking-wider text-white">
                CONTACT US
              </h3>
              <p className="mt-4 text-[13px] leading-relaxed text-slate-300">
                Kingdom of Bahrain
                <br />
                <a href="tel:+97317404977" className="hover:text-white">
                  +973 17 404 977
                </a>
              </p>
              <button
                type="button"
                onClick={() => onOpenContact('contact')}
                className="mt-5 inline-flex h-[36px] items-center justify-center rounded-[4px] bg-[#54EFB7] px-5 font-display text-[11px] font-bold tracking-wider text-[#17392e] transition-colors hover:bg-[#3be3a7] cursor-pointer"
              >
                CONTACT US
              </button>
            </div>

            {/* Solutions for */}
            <div>
              <h3 className="font-display text-[12px] font-semibold tracking-wider text-white">
                Solutions for
              </h3>
              <ul className="mt-4 space-y-2.5 font-sans text-[13px] font-light text-slate-300">
                {SOLUTIONS_FOR_LINKS.map((item) => (
                  <li key={item}>
                    <a href="#plugins" className="hover:text-[#54EFB7] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Payment Gateway solutions */}
            <div>
              <h3 className="font-display text-[12px] font-semibold tracking-wider text-white">
                Payment Gateway solutions
              </h3>
              <ul className="mt-4 space-y-2.5 font-sans text-[13px] font-light text-slate-300">
                {GATEWAY_SOLUTIONS_LINKS.map((item) => (
                  <li key={item}>
                    <a href="#features" className="hover:text-[#54EFB7] transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter + Social Icons */}
            <div>
              <h3 className="font-display text-[12px] font-semibold tracking-wider text-white">
                Sign up for Newsletter
              </h3>
              <form onSubmit={handleSubscribe} noValidate className="mt-4">
                <div className="flex overflow-hidden rounded-[4px] border border-white/25 bg-white/5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder="Enter email address"
                    aria-label="Enter email address"
                    className="h-[38px] w-full min-w-0 bg-transparent px-3 text-[12.5px] text-white placeholder:text-slate-300/70 outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="flex h-[38px] w-[40px] shrink-0 items-center justify-center bg-[#54EFB7] text-[#17392e] transition-colors hover:bg-[#3be3a7] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                {error && <p className="mt-1.5 text-[11px] text-rose-300">{error}</p>}
                {subscribed && (
                  <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[#54EFB7]">
                    <Check className="h-3.5 w-3.5" />
                    Subscribed!
                  </p>
                )}
              </form>

              <div className="mt-5 flex items-center gap-2.5">
                {[
                  { Icon: Twitter, label: 'Twitter' },
                  { Icon: Facebook, label: 'Facebook' },
                  { Icon: Linkedin, label: 'LinkedIn' },
                  { Icon: MessageCircle, label: 'WhatsApp', href: 'tel:+97317404977' },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href ?? '#contact-cta'}
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-white/15 text-white transition-colors hover:bg-[#54EFB7] hover:text-[#17392e]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom row: Payment badges left + Copyright & legal links right (exact Telr layout) */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {(['visa', 'visa-debit', 'mastercard', 'jcb', 'benefit', 'knet', 'mada'] as const).map(
                (badge) => (
                  <div
                    key={badge}
                    className="flex h-8 items-center justify-center rounded-[4px] bg-white px-2 shadow-xs"
                  >
                    <PaymentBadgeSvg id={badge} className="h-5 w-auto" />
                  </div>
                )
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-slate-300">
              <span>©2026 PayGcc. All Rights Reserved.</span>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-white cursor-pointer"
              >
                Terms And Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('refund')}
                className="hover:text-white cursor-pointer"
              >
                Refund Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating bottom-right WhatsApp & Scroll-to-Top buttons (exact original PAYGCC + Telr detail) */}
      <div className="fixed bottom-4 right-3 z-30 flex flex-col gap-1.5 sm:bottom-5 sm:right-5 sm:gap-2">
        <a
          href="tel:+97317404977"
          aria-label="WhatsApp support +973 17404 977"
          className="flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:h-10 sm:w-10"
        >
          <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
        </a>
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#7364FF] text-white shadow-lg transition-transform hover:scale-105 cursor-pointer sm:h-10 sm:w-10"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}
