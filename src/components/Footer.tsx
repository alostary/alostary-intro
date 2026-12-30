import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

type LegalDialogType = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalDialog, setLegalDialog] = useState<LegalDialogType>(null);

  useEffect(() => {
    if (!legalDialog) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLegalDialog(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalDialog]);

  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-editorial text-[22px] font-bold tracking-[0.06em] text-[#020120]"
            >
              {siteConfig.brand.name}
            </a>
            <p className="mt-2 font-editorial text-[16px] italic text-[#8F4E00]">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.68] text-[#554336]">
              {siteConfig.brand.shortDescription}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-[13px] font-semibold text-[#020120]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#554336]">
              <li>
                <a href="#home" className="transition-colors hover:text-[#020120]">
                  Home
                </a>
              </li>
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#020120]">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#apply"
                  className="font-medium text-[#8F4E00] transition-colors hover:text-[#D96700]"
                >
                  Become a Creator
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-[13px] font-semibold text-[#020120]">
              Contact &amp; Location
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#554336]">
              <li className="break-words">
                <span className="font-medium text-[#020120]">Email: </span>
                <span className="font-mono text-[12px]">{siteConfig.contact.email}</span>
              </li>
              <li className="break-words">
                <span className="font-medium text-[#020120]">WhatsApp: </span>
                <span className="font-mono text-[12px]">{siteConfig.contact.whatsapp}</span>
              </li>
              <li>
                <span className="font-medium text-[#020120]">Based in: </span>
                {siteConfig.contact.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F0DFD0] pt-6 text-[13px] text-[#554336] sm:flex-row sm:items-center">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalDialog('privacy')}
              className="underline decoration-[#F0DFD0] underline-offset-4 transition-colors hover:text-[#020120] hover:decoration-[#8F4E00]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDialog('terms')}
              className="underline decoration-[#F0DFD0] underline-offset-4 transition-colors hover:text-[#020120] hover:decoration-[#8F4E00]"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>

      {legalDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020120]/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-dialog-title"
          onClick={() => setLegalDialog(null)}
        >
          <div
            className="w-full max-w-lg border border-[#F0DFD0] bg-white p-6 shadow-lg sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2
                id="legal-dialog-title"
                className="font-editorial text-[22px] text-[#020120]"
              >
                {legalDialog === 'privacy'
                  ? 'Privacy Policy (Placeholder)'
                  : 'Terms and Conditions (Placeholder)'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalDialog(null)}
                aria-label="Close dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#F0DFD0] text-[#020120] hover:bg-[#FFF7EF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#554336]">
              {legalDialog === 'privacy'
                ? siteConfig.legal.privacyPolicyNotice
                : siteConfig.legal.termsNotice}
            </p>
            {/* <p className="mt-4 text-[12px] text-[#8F4E00]">
              Editable in <code className="font-mono">src/config/siteConfig.ts</code> under{' '}
              <code className="font-mono">legal</code>.
            </p> */}
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDialog(null)}
                className="rounded-sm bg-[#FF8812] px-5 py-2 text-[14px] font-semibold text-[#020120] transition-colors hover:bg-[#D96700] hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
