import { useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { PAYGCC_LEGAL } from '../data/paygccContent';

interface ContactModalProps {
  open: boolean;
  mode: 'contact' | 'trial';
  onClose: () => void;
}

export function ContactModal({ open, mode, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  const close = () => {
    setSent(false);
    setError('');
    setName('');
    setEmail('');
    setPhone('');
    setBusiness('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="animate-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#314655]/60 p-4 backdrop-blur-xs"
      onClick={close}
    >
      <div
        className="animate-modal-pop w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#111827]">
              {mode === 'trial' ? 'Try PAYGCC For Free' : 'Get In Touch'}
            </h2>
            <p className="mt-1 text-xs text-[#5c6670]">
              Connect directly with your local bank account. Call us anytime on +973 17404 977.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close dialog"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!sent ? (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-[42px] w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-[#26C896]"
            />
            <input
              type="text"
              placeholder="Company / Store name"
              value={business}
              onChange={(e) => setBusiness(e.target.value)}
              className="h-[42px] w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-[#26C896]"
            />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-[42px] w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-[#26C896]"
            />
            <input
              type="tel"
              placeholder="Phone / WhatsApp (+973 ...)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-[42px] w-full rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-[#26C896]"
            />
            {error && <p className="text-xs text-rose-600">{error}</p>}
            <button
              type="submit"
              className="mt-2 h-[44px] w-full rounded-[5px] bg-[#7364FF] font-display text-sm font-semibold text-white transition-colors hover:bg-[#5E4FE8] cursor-pointer"
            >
              {mode === 'trial' ? 'Request Free Trial' : 'Send Message'}
            </button>
          </form>
        ) : (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#54EFB7]/30 text-[#169D73]">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#111827]">
              Thank you, {name}!
            </h3>
            <p className="mt-2 text-sm text-[#5c6670]">
              Our PAYGCC team will reach out shortly to help set up your gateway directly with your
              bank account.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-6 h-[40px] rounded-[5px] bg-[#26C896] px-6 font-display text-sm font-semibold text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface LegalModalProps {
  docKey: 'privacy' | 'terms' | 'refund' | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  if (!docKey) return null;
  const doc = PAYGCC_LEGAL[docKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="animate-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#314655]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-modal-pop w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
          <h2 className="font-display text-lg font-bold text-[#111827]">{doc.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5c6670]">
          {doc.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 h-[38px] rounded-[5px] bg-[#314655] px-5 font-display text-xs font-semibold text-white cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
