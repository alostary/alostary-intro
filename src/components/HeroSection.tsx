import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { MediaImage } from './MediaImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative border-b border-[#F0DFD0] bg-white"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[13px] font-medium text-[#8F4E00]">
              {siteConfig.hero.kicker}
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-editorial text-[clamp(2.25rem,4.1vw,3.6rem)] font-normal leading-[1.12] tracking-[-0.015em] text-[#020120]"
            >
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.68] text-[#554336] sm:text-[17px]">
              {siteConfig.hero.supportingCopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#apply"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#FF8812] px-7 py-3 text-[15px] font-semibold text-[#020120] transition-colors duration-150 hover:bg-[#D96700] hover:text-white"
              >
                {siteConfig.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#how-it-works"
                className="inline-flex min-h-[44px] items-center whitespace-nowrap border-b border-[#8F4E00]/40 pb-1 text-[15px] font-medium text-[#020120] transition-colors duration-150 hover:border-[#D96700] hover:text-[#8F4E00]"
              >
                {siteConfig.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-10 border-t border-[#F0DFD0] pt-6">
              <p className="text-[13px] leading-relaxed text-[#554336]">
                <span className="font-semibold text-[#020120]">Currently onboarding:</span>{' '}
                Independent artists, handmade product creators, custom apparel studios,
                jewellery designers, resin &amp; crochet makers, and small businesses.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="flex h-full flex-col overflow-hidden rounded-sm border border-[#F0DFD0] bg-[#FFF7EF] p-3 sm:p-4">
              <div className="aspect-[4/3] w-full flex-1 overflow-hidden bg-[#FFF1E4] lg:aspect-auto lg:min-h-[380px]">
                <MediaImage
                  src={siteConfig.hero.image}
                  alt={siteConfig.hero.imageAlt}
                  loading="eager"
                  fallbackTitle="Curated Indian handmade creations"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#554336]">
                <span>{siteConfig.hero.imageCaption}</span>
                <span className="font-medium text-[#8F4E00]">{siteConfig.brand.tagline}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
