import { assetUrl, localeMetadata } from "../../config/site";
import Skeleton from "../ui/Skeleton";
import useSectionSettings from "../../content/useSectionSettings";
import { homeBannerContent } from "../../content/homeBannerContent";

export default function CommunityBanner({ locale, banner = homeBannerContent }) {
  const { status, data } = useSectionSettings("banner");
  const content = { ...(banner.content[locale] ?? banner.content.en), ...(data?.translations?.[locale] ?? {}) };
  const direction = localeMetadata[locale]?.direction ?? "ltr";

  if (status === "loading") return <section aria-busy="true" aria-label={{ en: "Loading", fa: "در حال بارگذاری", ps: "پورته کېږي" }[locale] ?? "Loading"} className="bg-white px-5 py-10 sm:px-8 sm:py-12 lg:py-14"><Skeleton className="mx-auto h-72 w-full max-w-7xl rounded-3xl" /></section>;

  return (
    <section aria-labelledby={`banner-${banner.id}-title`} className="bg-white px-5 py-10 sm:px-8 sm:py-12 lg:py-14" dir={direction}>
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-brand-secondary/15 bg-gradient-to-br from-brand-secondary/15 via-white to-brand-primary/5 shadow-lg shadow-brand-primary/5 lg:grid-cols-[1.15fr_0.85fr]">
        <div aria-hidden="true" className="absolute -start-16 -top-16 size-44 rounded-full border border-brand-secondary/20 bg-brand-secondary/10" />
        <div className="relative flex items-center px-6 py-9 sm:px-10 sm:py-11 lg:px-14 lg:py-12">
          <div className="max-w-xl">
            <span aria-hidden="true" className="mb-5 block h-1 w-14 rounded-full bg-brand-secondary" />
            <h2 id={`banner-${banner.id}-title`} className="font-heading text-h3 font-extrabold leading-[1.25] tracking-tight text-brand-primary">
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-8 text-muted sm:text-lg">
              {content.description}
            </p>
          </div>
        </div>

        <div className="relative h-56 overflow-hidden sm:h-64 lg:h-[19rem]">
          <img
            src={data?.image ?? assetUrl(banner.image)}
            alt={data?.image ? content.title : content.imageAlt}
            className="size-full object-contain transition duration-700 hover:scale-105"
            loading="lazy"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-primary/25 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
