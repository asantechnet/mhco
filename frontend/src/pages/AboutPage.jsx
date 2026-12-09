import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { aboutPageContent } from "../content/aboutPageContent";
import { assetUrl } from "../config/site";
import useAboutContent from "../content/useAboutContent";
import Skeleton from "../components/ui/Skeleton";

function AboutRow({ id, image, imageAlt, title, paragraph, imageFirst = false, headingLevel = "h2", loading = false }) {
  const Heading = headingLevel;

  return (
    <section id={id} className="scroll-mt-[4.75rem] px-5 py-5 sm:px-8 sm:py-7 lg:scroll-mt-[5.5rem] lg:px-10 lg:py-9">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[1.75rem] border border-brand-primary/10 bg-white shadow-[0_1rem_3rem_var(--brand-primary-shadow-08)] lg:grid-cols-12">
        <div
          className={`relative min-h-[17rem] overflow-hidden sm:min-h-[24rem] lg:col-span-6 lg:min-h-[30rem] ${
            imageFirst ? "order-1" : "order-1 lg:order-2"
          }`}
        >
          {loading ? <Skeleton className="absolute inset-0 size-full rounded-none" /> : <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 size-full object-cover"
          />}
          <div className="absolute inset-x-0 top-0 h-2 bg-brand-secondary" />
          <div className="absolute inset-0 bg-linear-to-t from-brand-primary/25 via-transparent to-transparent" />
        </div>
        <div
          className={`relative space-y-4 p-6 text-start sm:p-10 lg:col-span-6 lg:flex lg:flex-col lg:justify-center lg:p-14 xl:p-16 ${
            imageFirst ? "order-2" : "order-2 lg:order-1"
          }`}
        >
          <div className="h-1 w-12 rounded-full bg-brand-secondary" />
          <Heading className="font-heading text-2xl font-extrabold leading-[1.15] tracking-tight text-brand-primary sm:text-3xl lg:text-4xl">
            {loading ? <Skeleton className="h-9 w-4/5" /> : title}
          </Heading>
          <div className="space-y-4 text-justify text-base leading-8 text-muted sm:text-lg">
            {loading ? <div className="space-y-3" aria-hidden="true"><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /></div> : <p className="whitespace-pre-line">{paragraph}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage({ locale }) {
  const content = aboutPageContent[locale];
  const { status, data } = useAboutContent();
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash === "#our-mission" || hash === "#our-vision") {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash, key, status, locale]);
  const saved = data?.translations?.[locale];
  const row = (section) => data?.translations && !saved?.[section]
    ? { ...content[section], title: "", paragraph: "" }
    : { ...content[section], ...saved?.[section] };
  const notice = locale === "fa" ? "محتوای این زبان در دسترس نیست." : locale === "ps" ? "د دې ژبې منځپانګه نشته." : "Content is unavailable in this language.";
  const errorNotice = locale === "fa" ? "نمایش محتوای ذخیره‌شده ممکن نشد؛ محتوای پیش‌فرض نشان داده می‌شود." : locale === "ps" ? "خوندي منځپانګه پورته نه شوه؛ اصلي منځپانګه ښودل کېږي." : "Saved content could not be loaded; showing the original content.";

  return (
    <main className="bg-white pb-20 pt-4 sm:pb-24 lg:pb-28 lg:pt-10 xl:pb-16">
      {status === "error" && <p role="alert" className="mx-auto max-w-7xl px-5 text-sm text-muted">{errorNotice}</p>}
      {data?.translations && !saved && <p role="status" className="mx-auto max-w-7xl px-5 text-sm text-muted">{notice}</p>}
      {status === "loading" ? <div role="status" aria-busy="true"><span className="sr-only">Loading</span><AboutRow id="our-mission" loading /><AboutRow id="our-vision" loading imageFirst /></div> : <>
        <AboutRow id="our-mission" image={data?.images?.overview ?? assetUrl("media/about-us-1.jpg")} {...row("overview")} />
        <AboutRow id="our-vision" image={data?.images?.approach ?? assetUrl("media/about-us-2.png")} imageFirst {...row("approach")} />
      </>}
    </main>
  );
}
