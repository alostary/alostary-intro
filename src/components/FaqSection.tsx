import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqs[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-[#F0DFD0] bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-[13px] font-medium text-[#8F4E00]">FAQ</p>
              <h2
                id="faq-heading"
                className="mt-3 font-editorial text-[clamp(1.9rem,3vw,2.55rem)] font-normal leading-[1.18] text-[#020120]"
              >
                Frequently asked questions.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#554336]">
                Straightforward answers about where ALOSTARY stands today, who can join, and
                what is still being finalised before launch.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#F0DFD0] border-y border-[#F0DFD0]">
              {siteConfig.faqs.map((faq) => {
                const isOpen = openId === faq.id;
                const panelId = `faq-panel-${faq.id}`;
                const triggerId = `faq-trigger-${faq.id}`;

                return (
                  <div key={faq.id}>
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        onClick={() => toggleItem(faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex min-h-[56px] w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#8F4E00]"
                      >
                        <span className="font-editorial text-[19px] font-normal leading-snug text-[#020120]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#8F4E00] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="pb-6 pr-8 text-[15px] leading-[1.72] text-[#554336]"
                      >
                        <p>{faq.answer}</p>
                        {faq.isPlaceholderNote && (
                          <p className="mt-2.5 text-[12px] text-[#8F4E00]">
                            Bracketed placeholders indicate details to be confirmed in{' '}
                            <code className="font-mono">siteConfig.ts</code> prior to launch.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
