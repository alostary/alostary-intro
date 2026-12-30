import { siteConfig } from '../config/siteConfig';

export function WorkflowSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-[#F0DFD0] bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#8F4E00]">
            Intended Marketplace Workflow · Under Development
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal leading-[1.18] text-[#020120]"
          >
            How it works
          </h2>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#554336]">
            The marketplace platform is currently being built. Below is the intended
            five-step workflow designed to keep custom orders clear for both creators and
            buyers.
          </p>
        </div>

        <div className="relative mt-14">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[21px] hidden h-px bg-[#F0DFD0] lg:block"
            aria-hidden="true"
          />

          <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {siteConfig.workflowSteps.map((item, index) => (
              <li
                key={item.step}
                className="relative flex flex-col border-l border-[#F0DFD0] pl-6 lg:border-l-0 lg:pl-0"
              >
                <div className="flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F0DFD0] bg-[#FFF7EF] font-editorial text-[16px] font-normal tabular-nums text-[#8F4E00]">
                    {index + 1}
                  </span>
                  <span className="text-[12px] font-medium text-[#8F4E00] lg:sr-only">
                    {item.step}
                  </span>
                </div>

                <p className="mt-5 hidden text-[12px] font-medium text-[#8F4E00] lg:block">
                  {item.step}
                </p>
                <h3 className="mt-2 font-editorial text-[19px] font-normal leading-snug text-[#020120] lg:mt-1.5">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#554336]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
