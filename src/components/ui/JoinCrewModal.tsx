import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Compass, Info, X } from 'lucide-react';
import { TECHNICAL_DOMAINS } from '../../data/innotechData';

interface JoinCrewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function JoinCrewModal({ isOpen, onClose }: JoinCrewModalProps) {
  const [name, setName] = useState('');
  const [branch, setBranch] = useState('');
  const [domain, setDomain] = useState(TECHNICAL_DOMAINS[0].officialName);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters) to preview the form.');
      return;
    }
    if (!branch.trim()) {
      setError('Please enter your department or branch (e.g., CSE).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040607]/88 p-4 backdrop-blur-md"
      onClick={resetAndClose}
    >
      <div
        className="panel-bevel relative w-full max-w-lg border border-[#C8A46B]/45 bg-[#0D1519] p-6 sm:p-8 text-[#EAE3D6] shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close Join the Crew modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-[#C8A46B]/40 bg-[#080B0C] text-[#EAE3D6] hover:border-[#E1C38D] hover:text-[#E1C38D] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Prototype Notice Banner */}
        <div className="mb-5 flex items-start gap-2.5 border border-[#65B9B3]/35 bg-[#102A30]/45 p-3 text-xs leading-relaxed text-[#EAE3D6]/90">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#65B9B3]" aria-hidden="true" />
          <span>
            <strong>Frontend Prototype Demo:</strong> No backend is connected and no personal data is
            transmitted or stored. Official recruitment links are published by Innotech Club.
          </span>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#65B9B3]" aria-hidden="true" />
            <h2
              id="join-modal-title"
              className="font-display text-2xl font-bold uppercase text-[#EAE3D6]"
            >
              CREW BRIEF LOGGED (DEMO)
            </h2>
            <p className="text-sm leading-relaxed text-[#A6AFAD]">
              Thank you, <span className="text-[#E1C38D]">{name}</span> ({branch}). Your simulated
              interest in <span className="text-[#65B9B3]">{domain}</span> passed client-side
              validation.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="btn-bevel bg-[#C8A46B] px-6 py-2.5 font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#080B0C] hover:bg-[#E1C38D] cursor-pointer"
            >
              Return to Nexus
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.24em] text-[#C8A46B]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              INNOTECH NEXUS • INTEREST PREVIEW
            </div>

            <h2
              id="join-modal-title"
              className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#EAE3D6]"
            >
              JOIN THE CREW
            </h2>

            {error && (
              <p
                role="alert"
                className="border border-red-400/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
              >
                {error}
              </p>
            )}

            <div>
              <label
                htmlFor="crew-name"
                className="mb-1.5 block font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#A6AFAD]"
              >
                Full Name
              </label>
              <input
                id="crew-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full border border-[#C8A46B]/30 bg-[#080B0C] px-3.5 py-2.5 text-sm text-[#EAE3D6] placeholder:text-[#A6AFAD]/45 focus:border-[#E1C38D] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="crew-branch"
                className="mb-1.5 block font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#A6AFAD]"
              >
                Branch / Semester
              </label>
              <input
                id="crew-branch"
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="e.g., CSE • 4th Semester"
                className="w-full border border-[#C8A46B]/30 bg-[#080B0C] px-3.5 py-2.5 text-sm text-[#EAE3D6] placeholder:text-[#A6AFAD]/45 focus:border-[#E1C38D] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="crew-domain"
                className="mb-1.5 block font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#A6AFAD]"
              >
                Primary Territory Interest
              </label>
              <select
                id="crew-domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full border border-[#C8A46B]/30 bg-[#080B0C] px-3.5 py-2.5 text-sm text-[#EAE3D6] focus:border-[#E1C38D] focus:outline-none"
              >
                {TECHNICAL_DOMAINS.map((d) => (
                  <option key={d.id} value={d.officialName}>
                    {d.officialName} — {d.territoryTitle}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="crew-note"
                className="mb-1.5 block font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#A6AFAD]"
              >
                What do you want to build? (Optional)
              </label>
              <textarea
                id="crew-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share a curiosity or project goal"
                className="w-full border border-[#C8A46B]/30 bg-[#080B0C] px-3.5 py-2 text-sm text-[#EAE3D6] placeholder:text-[#A6AFAD]/45 focus:border-[#E1C38D] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full btn-bevel bg-[#C8A46B] py-3 font-condensed text-sm font-bold uppercase tracking-[0.22em] text-[#080B0C] transition-colors hover:bg-[#E1C38D] cursor-pointer"
            >
              Preview Crew Submission
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
