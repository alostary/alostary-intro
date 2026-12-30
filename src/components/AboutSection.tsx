import { siteConfig } from '../config/siteConfig';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#F0DFD0] bg-[#FFF7EF] py-20 sm:py-24 lg:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#8F4E00]">About ALOSTARY</p>
            <h2
              id="about-heading"
              className="mt-3 font-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal leading-[1.18] text-[#020120]"
            >
              Commerce should feel more personal.
            </h2>
            <p className="mt-6 text-[14px] leading-relaxed text-[#554336]">
              Part of the <span className="font-medium text-[#020120]">{siteConfig.brand.parentConcept}</span>{' '}
              concept, starting in Bikaner and nearby towns before expanding more widely.
            </p>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <p className="text-[16px] leading-[1.72] text-[#020120] sm:text-[17px]">
              ALOSTARY is a pre-launch marketplace being developed for customised,
              personalised, and made-to-order products. It is not a social media app or an
              AI-first platform — it is a focused commerce marketplace built around real
              products, skilled creators, and specific customer requirements.
            </p>

            <div className="grid grid-cols-1 gap-8 border-t border-[#F0DFD0] pt-8 sm:grid-cols-2">
              <div>
                <h3 className="font-editorial text-[19px] text-[#020120]">
                  For buyers seeking something specific
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#554336]">
                  Customers often struggle to find the right creator for a personalised gift,
                  custom garment, or handmade piece. Scrolling through disconnected pages makes
                  comparing options and sharing requirements difficult.
                </p>
              </div>

              <div>
                <h3 className="font-editorial text-[19px] text-[#020120]">
                  For creators juggling every order
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#554336]">
                  Talented makers and small businesses frequently depend on scattered social
                  media conversations, personal referrals, and manual follow-ups just to
                  capture details, agree on pricing, and keep orders on track.
                </p>
              </div>
            </div>

            <div className="border-t border-[#F0DFD0] pt-6">
              <p className="text-[15px] leading-[1.7] text-[#554336]">
                Our goal is to create a more organised connection between both sides — bringing
                product discovery, creator discovery, customisation requirements, direct
                communication, pricing discussions, order tracking, payment coordination, and
                fulfilment together under one roof.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
