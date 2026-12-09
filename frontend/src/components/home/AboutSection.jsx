import { CheckCircle2, UsersRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { assetUrl } from "../../config/site";
import Skeleton from "../ui/Skeleton";
import useAboutContent from "../../content/useAboutContent";

export default function AboutSection({ locale }) {
  const { t } = useTranslation();
  const benefits = t("aboutSection.benefits", { returnObjects: true });
  const { status, data } = useAboutContent();
  const saved = data?.translations?.[locale]?.home;
  const missingTranslation = Boolean(data?.translations) && !saved;
  const paragraph = saved?.paragraph ?? (missingTranslation ? "" : t("aboutSection.paragraph"));
  const image = data?.images?.home ?? assetUrl("media/about-section.jpg");
  const notice = locale === "fa" ? "محتوای این زبان در دسترس نیست." : locale === "ps" ? "د دې ژبې منځپانګه نشته." : "Content is unavailable in this language.";
  const errorNotice = locale === "fa" ? "نمایش محتوای ذخیره‌شده ممکن نشد؛ محتوای پیش‌فرض نشان داده می‌شود." : locale === "ps" ? "خوندي منځپانګه پورته نه شوه؛ اصلي منځپانګه ښودل کېږي." : "Saved content could not be loaded; showing the original content.";

  return (
    <section id="about" aria-labelledby="about-title" className="bg-brand-primary/[0.035] px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1.25rem_3.5rem_var(--brand-primary-shadow-08)] lg:grid-cols-[1fr_1.08fr]">
        <div className="relative min-h-[19rem] overflow-hidden sm:min-h-[26rem] lg:min-h-full">
          <div className="absolute inset-x-0 top-0 h-2 bg-brand-secondary" />
          {status === "loading" ? <Skeleton className="size-full rounded-none" /> : <img
            src={image}
            alt={t("aboutSection.imageAlt")}
            className="absolute inset-0 size-full object-cover"
          />}
          <div className="absolute inset-0 bg-linear-to-t from-brand-primary/45 via-transparent to-transparent" />
        </div>

        <div className="max-w-2xl p-6 sm:p-10 lg:p-12 xl:p-16">
          {status === "error" && <p role="alert" className="mb-3 text-sm text-muted">{errorNotice}</p>}
          {missingTranslation && <p role="status" className="mb-3 text-sm text-muted">{notice}</p>}
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-brand-secondary">
            <UsersRound aria-hidden="true" className="size-5" strokeWidth={2} />
            {t("aboutSection.eyebrow")}
          </p>
          <h2 id="about-title" className="mt-4 font-heading text-h2 font-extrabold leading-[1.15] tracking-tight text-brand-primary">
            {status === "loading" ? <Skeleton className="h-10 w-3/4" /> : saved?.title ?? (missingTranslation ? "" : t("aboutSection.title"))}
          </h2>
          <div className="mt-6 space-y-4 text-base leading-8 text-muted sm:text-lg">
            {status === "loading" ? <div className="space-y-3" aria-hidden="true"><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-full" /></div> : <p className="whitespace-pre-line text-justify">{paragraph}</p>}
          </div>
          <ul className="mt-8 grid gap-2.5 border-t border-brand-primary/10 pt-7 sm:grid-cols-2" role="list">
            {(status === "loading" ? ["", "", "", ""] : saved?.benefits ?? (missingTranslation ? [] : benefits)).map((benefit, index) => (
              <li key={index} className="flex items-center gap-2.5 rounded-lg bg-brand-primary/[0.04] px-3 py-2.5 text-sm font-semibold text-ink sm:text-base">
                {status === "loading" ? <Skeleton className="size-5 shrink-0 rounded-full" /> : <CheckCircle2 className="size-5 shrink-0 text-brand-secondary" aria-hidden="true" />}
                <span>{status === "loading" ? <Skeleton className="h-5 w-24" /> : benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
