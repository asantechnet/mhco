import { ChevronRight, Home } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { localizedPath } from "../../lib/localizedPath";
import { useWebsiteOptions } from "../../websiteOptions/websiteOptionsContext";
import { listPublicProgramCategories } from "../../content/programApi";

export default function Breadcrumb({ locale, page, detailTitle, detailCategory, categorySlug }) {
  const { t } = useTranslation();
  const { websiteOptions } = useWebsiteOptions();
  const [categoryName, setCategoryName] = useState("");
  useEffect(() => {
    if (!categorySlug) { queueMicrotask(() => setCategoryName("")); return undefined; }
    let active = true;
    listPublicProgramCategories(locale).then((categories) => {
      if (active) setCategoryName(categories.find((category) => category.slug === categorySlug)?.name ?? "");
    }).catch(() => { if (active) setCategoryName(""); });
    return () => { active = false; };
  }, [categorySlug, locale]);
  const homePath = localizedPath(locale);
  const pageTitle = categoryName || detailTitle || t(`navigation.${page.key}`);
  const breadcrumbTitle = detailCategory ?? pageTitle;
  const pagePath = localizedPath(locale, page.slug);

  return (
    <section
      aria-labelledby="breadcrumb-title"
      className="relative isolate flex min-h-40 items-center overflow-hidden px-5 py-7 sm:min-h-44 sm:px-8 sm:py-8 lg:min-h-[15rem] lg:py-9"
    >
      <img
        src={websiteOptions.breadcrumbBackgroundUrl}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 size-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#071637]/95 via-brand-primary/88 to-[#071637]/75" />
      <div aria-hidden="true" className="absolute -start-16 top-1/2 -z-10 size-52 -translate-y-1/2 rounded-full border border-white/20 bg-white/5 blur-[1px] sm:-start-10 sm:size-64" />
      <div aria-hidden="true" className="absolute -end-10 -top-16 -z-10 size-44 rounded-full border border-white/15 bg-brand-secondary/20 sm:size-60" />
      <div className="mx-auto w-full max-w-7xl text-center text-white">
        <div className="inline-flex max-w-full flex-col items-center rounded-2xl border border-white/15 bg-white/10 px-5 py-4 shadow-2xl shadow-black/10 backdrop-blur-sm sm:px-8 sm:py-5">
          <h1 id="breadcrumb-title" className="font-heading text-lg font-extrabold tracking-tight sm:text-xl md:text-2xl lg:text-3xl">
            {pageTitle}
          </h1>
          <nav aria-label="Breadcrumb" className="mt-2.5 flex justify-center sm:mt-3">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-white/80 sm:text-sm">
            <li>
              <Link to={homePath} className="inline-flex items-center gap-1.5 transition hover:text-white">
                <Home className="size-4" aria-hidden="true" />
                {t("navigation.home")}
              </Link>
            </li>
            {page.parent === "about" && <li className="inline-flex items-center gap-2"><ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" /><Link className="transition hover:text-white" to={localizedPath(locale, "about-us")}>{t("navigation.about")}</Link></li>}
            {detailTitle && <li className="inline-flex items-center gap-2"><ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" /><Link className="transition hover:text-white" to={pagePath}>{t(`navigation.${page.key}`)}</Link></li>}
            <li className="inline-flex items-center gap-2" aria-current="page">
              <ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              <span className="text-white">{breadcrumbTitle}</span>
            </li>
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}
