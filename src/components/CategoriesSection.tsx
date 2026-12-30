import { Palette, Lamp, Sparkles } from 'lucide-react';
import { siteConfig, type CategoryItem } from '../config/siteConfig';
import { MediaImage } from './MediaImage';

function SecondaryMotifIcon({ motif }: { motif: CategoryItem['motif'] }) {
  if (motif === 'decor') {
    return <Lamp className="h-5 w-5 text-[#8F4E00]" aria-hidden="true" strokeWidth={1.6} />;
  }
  if (motif === 'artwork') {
    return <Palette className="h-5 w-5 text-[#8F4E00]" aria-hidden="true" strokeWidth={1.6} />;
  }
  return <Sparkles className="h-5 w-5 text-[#8F4E00]" aria-hidden="true" strokeWidth={1.6} />;
}

export function CategoriesSection() {
  const featured = siteConfig.categories.filter((item) => item.featured);
  const secondary = siteConfig.categories.filter((item) => !item.featured);

  return (
    <section
      id="categories"
      className="border-b border-[#F0DFD0] bg-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="categories-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F0DFD0] pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#8F4E00]">Planned Categories</p>
            <h2
              id="categories-heading"
              className="mt-3 font-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal leading-[1.18] text-[#020120]"
            >
              What can you discover on ALOSTARY?
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-[#554336]">
            A curated view of the handmade and customised product categories we are welcoming
            into our initial creator network.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
          {featured.map((category, index) => {
            const isHeroPair = index < 2;
            return (
              <article
                key={category.id}
                className={`group flex flex-col ${
                  isHeroPair ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden border border-[#F0DFD0] bg-[#FFF7EF]">
                  <MediaImage
                    src={category.image || ''}
                    alt={category.imageAlt || category.title}
                    fallbackTitle={category.title}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <p className="text-[12px] text-[#8F4E00]">{category.examples}</p>
                  <h3 className="mt-1.5 font-editorial text-[22px] font-normal text-[#020120]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#554336]">
                    {category.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 border-t border-[#F0DFD0] pt-12">
          <p className="mb-8 text-[13px] font-medium text-[#8F4E00]">
            More categories open for early creators
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {secondary.map((category) => (
              <article
                key={category.id}
                className="flex flex-col border border-[#F0DFD0] bg-[#FFF7EF] p-6 sm:p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#F0DFD0] bg-white">
                  <SecondaryMotifIcon motif={category.motif} />
                </div>
                <p className="mt-5 text-[12px] text-[#8F4E00]">{category.examples}</p>
                <h3 className="mt-1.5 font-editorial text-[21px] font-normal text-[#020120]">
                  {category.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#554336]">
                  {category.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
