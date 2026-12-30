import { siteConfig } from '../config/siteConfig';

export function BenefitsSection() {
  return (
    <section
      id="why-join"
      className="border-b border-[#F0DFD0] bg-[#FFF7EF] py-20 sm:py-24 lg:py-28"
      aria-labelledby="why-join-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[13px] font-medium text-[#8F4E00]">For Creators</p>
              <h2
                id="why-join-heading"
                className="mt-3 font-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal leading-[1.18] text-[#020120]"
              >
                More opportunities for what you create.
              </h2>
              <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.7] text-[#554336]">
                We are building ALOSTARY alongside early creators so the experience reflects
                how handmade and made-to-order businesses genuinely work.
              </p>
              <p className="mt-5 border-t border-[#F0DFD0] pt-5 text-[13px] leading-relaxed text-[#554336]">
                Note: Joining ALOSTARY does not guarantee orders, income, sales volume, or
                customer traffic. We aim to offer a clearer discovery channel and a more
                organised custom order experience as the marketplace develops.
              </p>
              <div className="mt-7">
                <a
                  href="#apply"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#FF8812] px-6 py-2.5 text-[14px] font-semibold text-[#020120] transition-colors duration-150 hover:bg-[#D96700] hover:text-white"
                >
                  Apply for Early Creator Access
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#F0DFD0] border-y border-[#F0DFD0]">
              {siteConfig.benefits.map((benefit) => (
                <li
                  key={benefit.number}
                  className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6 sm:py-8"
                >
                  <span className="font-editorial text-[20px] tabular-nums text-[#8F4E00] sm:col-span-2">
                    {benefit.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-editorial text-[22px] font-normal text-[#020120]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 max-w-[56ch] text-[15px] leading-[1.68] text-[#554336]">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
