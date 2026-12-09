import { MessageCircleHeart, UserRound } from "lucide-react";
import Skeleton from "../ui/Skeleton";
import useSectionSettings from "../../content/useSectionSettings";
import { testimonialContent } from "../../content/testimonialContent";

export default function Testimonial({ locale }) {
  const { status, data } = useSectionSettings("testimonial");
  const content = { ...(testimonialContent[locale] ?? testimonialContent.en), ...(data?.translations?.[locale] ?? {}) };

  if (status === "loading") {
    return <section aria-busy="true" aria-label="Loading" className="bg-brand-primary px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
        <div className="space-y-4"><Skeleton className="h-5 w-36" /><Skeleton className="h-12 w-full max-w-sm" /></div>
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    </section>;
  }

  return (
    <section aria-labelledby="testimonial-title" className="relative isolate overflow-hidden bg-brand-primary px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="absolute -end-20 -top-20 size-72 rounded-full border-[1.25rem] border-white/5 sm:size-96" />
      <div aria-hidden="true" className="absolute -bottom-20 -start-20 size-64 rounded-full bg-brand-secondary/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-8 xl:gap-10">
        <div className="max-w-md">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-brand-secondary"><MessageCircleHeart aria-hidden="true" className="size-5" strokeWidth={2} />{content.eyebrow}</p>
          <h2 id="testimonial-title" className="mt-4 font-heading text-h2 font-extrabold leading-[1.15] text-white">
            {content.titleStart} <span className="text-brand-secondary">{content.titleAccent}</span>
          </h2>
          <div className="mt-7 h-px w-20 bg-white/30" />
        </div>

        <figure className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-[0_1.5rem_4rem_rgb(6_25_61_/_0.3)] sm:p-9 lg:p-11">
          <blockquote className="relative">
            <p className="max-w-3xl text-start font-heading text-base font-semibold leading-7 text-ink sm:text-lg sm:leading-8 lg:text-xl lg:leading-9">“{content.quote}”</p>
            <footer className="mt-8 flex items-center gap-3 border-t border-brand-primary/10 pt-5">
              <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-secondary text-white"><UserRound className="size-5" /></span>
              <div className="text-start">
                <cite className="block text-base font-extrabold not-italic text-brand-primary">{content.name}</cite>
                <p className="mt-0.5 text-sm text-muted">{content.role}</p>
              </div>
            </footer>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
