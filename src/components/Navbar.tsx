import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { PaygccLogo } from './BrandAssets';

interface NavbarProps {
  onOpenContact: (mode?: 'contact' | 'trial') => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#features', label: 'Features' },
  { href: '#plugins', label: 'Plugins' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact-cta', label: 'Contact Us' },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[74px] max-w-[1220px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Left: Exact PAYGCC Mint P logo + Navigation matching Telr spacing */}
        <div className="flex items-center gap-8 lg:gap-10">
          <a href="#top" className="shrink-0 whitespace-nowrap" aria-label="PAYGCC Home">
            <PaygccLogo className="h-9 w-auto" />
          </a>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-[14px] font-normal text-[#333333] transition-colors hover:text-[#1CB98A] whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Phone/WhatsApp + Contact/Try For Free + Get In Touch (exact Telr right action cluster) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="tel:+97317404977"
            className="inline-flex items-center gap-1.5 px-2 font-sans text-[13px] font-normal text-[#1DB385] hover:text-[#15936d] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>+973 17404 977</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenContact('trial')}
            className="inline-flex h-[38px] items-center justify-center rounded-[5px] border border-slate-200 bg-white px-4 font-display text-[13px] font-medium text-[#222222] shadow-xs transition-colors hover:border-[#7364FF] hover:text-[#7364FF] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Try For Free
          </button>

          <button
            type="button"
            onClick={() => onOpenContact('contact')}
            className="inline-flex h-[38px] items-center justify-center rounded-[5px] bg-[#26C896] px-5 font-display text-[13px] font-medium text-white transition-colors hover:bg-[#1EB284] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get In Touch
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 lg:hidden cursor-pointer"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="animate-menu-drop border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[42px] items-center rounded-md px-3 font-display text-sm font-medium text-[#222222] hover:bg-slate-50 hover:text-[#1CB98A]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <a
                href="tel:+97317404977"
                className="flex min-h-[40px] items-center justify-center gap-2 font-display text-sm font-medium text-[#1DB385]"
              >
                <MessageCircle className="h-4 w-4" />
                +973 17404 977
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenContact('contact');
                }}
                className="min-h-[42px] w-full rounded-[5px] bg-[#26C896] px-4 font-display text-sm font-semibold text-white cursor-pointer"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
