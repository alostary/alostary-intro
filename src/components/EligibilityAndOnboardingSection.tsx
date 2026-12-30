import { Check } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function EligibilityAndOnboardingSection() {
  return (
    <>
      <section
        id="eligibility"
        className="border-b border-[#F0DFD0] bg-white py-20 sm:py-24"
        aria-labelledby="eligibility-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#8F4E00]">Who Can Join</p>
              <h2
                id="eligibility-heading"
                className="mt-3 font-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal leading-[1.18] text-[#020120]"
              >
                Made something unique? You belong here.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.7] text-[#554336]">
                Whether you work from a home studio, run a small handmade workshop, or lead
                an independent creative business, we would be glad to learn about your work.
              </p>

              <div className="mt-8 border border-[#F0DFD0] bg-[#FFF7EF] p-6">
                <h3 className="font-editorial text-[18px] text-[#020120]">
                  Especially welcoming creators from
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#554336]">
                  Bikaner and nearby towns across Rajasthan — independent artists, handmade
                  gift studios, custom apparel tailors &amp; designers, jewellery makers,
                  resin artists, crochet crafters, and home décor creators.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="mb-5 text-[13px] font-medium text-[#8F4E00]">
                Eligibility Expectations
              </p>
              <ul className="divide-y divide-[#F0DFD0] border-y border-[#F0DFD0]">
                {siteConfig.eligibilityCriteria.map((criterion) => (
                  <li
                    key={criterion}
                    className="flex items-start gap-4 py-5 text-[15px] leading-[1.65] text-[#020120]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#D96700]"
                      aria-hidden="true"
                      strokeWidth={2.2}
                    />
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="onboarding"
        className="border-b border-[#F0DFD0] bg-[#FFF1E4] py-20 sm:py-24"
        aria-labelledby="onboarding-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#8F4E00]">
                Creator Onboarding Process
              </p>
              <h2
                id="onboarding-heading"
                className="mt-3 font-editorial text-[clamp(1.85rem,2.8vw,2.4rem)] font-normal leading-[1.2] text-[#020120]"
              >
                What happens after you reach out.
              </h2>
            </div>
            <p className="max-w-sm text-[13px] leading-relaxed text-[#554336]">
              Every application is reviewed personally by our team. Submitting an application
              does not guarantee acceptance or immediate sales.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {siteConfig.onboardingSteps.map((step) => (
              <li
                key={step.step}
                className="flex flex-col border border-[#F0DFD0] bg-white p-6"
              >
                <span className="font-editorial text-[22px] tabular-nums text-[#8F4E00]">
                  {step.step}
                </span>
                <h3 className="mt-4 font-editorial text-[18px] leading-snug text-[#020120]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#554336]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
