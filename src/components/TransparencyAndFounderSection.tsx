import { User } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaImage } from './MediaImage';

export function TransparencyAndFounderSection() {
  return (
    <>
      <section
        id="transparency"
        className="border-b border-[#F0DFD0] bg-white py-20 sm:py-24"
        aria-labelledby="transparency-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#8F4E00]">
                Commercial Transparency
              </p>
              <h2
                id="transparency-heading"
                className="mt-3 font-editorial text-[clamp(1.9rem,3vw,2.55rem)] font-normal leading-[1.18] text-[#020120]"
              >
                Clear expectations. Better partnerships.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#554336]">
                Because ALOSTARY is in its pre-launch stage, certain commercial policies are
                still being finalised. Rather than guessing or publishing temporary promises,
                we mark pending policies clearly below and share confirmed details directly
                before onboarding.
              </p>
            </div>

            <div className="lg:col-span-7">
              <dl className="divide-y divide-[#F0DFD0] border-y border-[#F0DFD0]">
                {siteConfig.commercialTerms.map((term) => (
                  <div
                    key={term.label}
                    className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-12 sm:gap-6 sm:py-6"
                  >
                    <dt className="text-[14px] font-semibold text-[#020120] sm:col-span-4">
                      {term.label}
                    </dt>
                    <dd className="sm:col-span-8">
                      <p
                        className={`text-[15px] leading-relaxed ${
                          term.isPlaceholder
                            ? 'font-mono text-[13px] text-[#8F4E00]'
                            : 'font-medium text-[#020120]'
                        }`}
                      >
                        {term.value}
                      </p>
                      {term.note && (
                        <p className="mt-1 text-[13px] leading-relaxed text-[#554336]">
                          {term.note}
                        </p>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section
        id="founder"
        className="border-b border-[#F0DFD0] bg-[#FFF7EF] py-20 sm:py-24"
        aria-labelledby="founder-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-16"> */}
            {/* <div className="md:col-span-4 lg:col-span-4">
              {siteConfig.founder.photoUrl ? (
                <div className="aspect-[4/5] w-full max-w-[300px] overflow-hidden border border-[#F0DFD0] bg-white p-2">
                  <MediaImage
                    src={siteConfig.founder.photoUrl}
                    alt={`Portrait of ${siteConfig.founder.name}, ${siteConfig.founder.role}`}
                    fallbackTitle={siteConfig.founder.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/5] w-full max-w-[300px] flex-col items-center justify-center border border-dashed border-[#D9C2AD] bg-white p-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F0DFD0] bg-[#FFF1E4] text-[#8F4E00]">
                    <User className="h-7 w-7" aria-hidden="true" strokeWidth={1.6} />
                  </div>
                  <p className="mt-4 font-editorial text-[20px] text-[#020120]">
                    {siteConfig.founder.name}
                  </p>
                  <p className="mt-1 text-[13px] text-[#8F4E00]">
                    Founder photograph placeholder
                  </p>
                  <p className="mt-2 max-w-[20ch] text-[12px] leading-relaxed text-[#554336]">
                    Optional portrait slot — add a verified image URL in siteConfig.ts.
                  </p>
                </div>
              )}
            </div> */}

            <div className="md:col-span-8 lg:col-span-8">
              <p className="text-[13px] font-medium text-[#8F4E00]">Objective of the Founder</p>
              <h2
                id="founder-heading"
                className="mt-3 font-editorial text-[clamp(1.75rem,2.6vw,2.2rem)] font-normal leading-[1.2] text-[#020120]"
              >
                A note from {siteConfig.founder.name}
              </h2>
              <blockquote className="mt-6 max-w-[58ch] font-editorial text-[clamp(1.15rem,1.9vw,1.45rem)] italic leading-[1.6] text-[#020120]">
                “{siteConfig.founder.statement}”
              </blockquote>
              <div className="mt-6 border-t border-[#F0DFD0] pt-5 text-[14px] text-[#554336]">
                <span className="font-semibold text-[#020120]">{siteConfig.founder.name}</span>
                <span className="mx-2 text-[#8F4E00]" aria-hidden="true">·</span>
                <span>{siteConfig.founder.role}</span>
                <span className="mx-2 text-[#8F4E00]" aria-hidden="true">·</span>
                <span>{siteConfig.founder.location}</span>
              </div>
            </div>
          {/* </div> */}
        </div>
      </section>
    </>
  );
}
