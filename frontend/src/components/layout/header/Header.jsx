import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Menu, Phone, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { navigationItems } from "../../../config/site";
import { localizedPath } from "../../../lib/localizedPath";
import { phoneDigits, useFooterSettings } from "../../../content/footerSettingsContext";
import LanguageSwitcher from "./LanguageSwitcher";
import NavigationDropdown from "./NavigationDropdown";
import IconButton from "../../ui/IconButton";
import MhcoLogo from "../../brand/MhcoLogo";
import { useWebsiteOptions } from "../../../websiteOptions/websiteOptionsContext";
import { listPublicProgramCategories } from "../../../content/programApi";

export default function Header({ locale, slug }) {
  const { t } = useTranslation();
  const { settings } = useFooterSettings();
  const { websiteOptions } = useWebsiteOptions();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [programCategories, setProgramCategories] = useState([]);

  useEffect(() => {
    let active = true;
    listPublicProgramCategories(locale).then((categories) => { if (active) setProgramCategories(categories); }).catch(() => { if (active) setProgramCategories([]); });
    return () => { active = false; };
  }, [locale]);

  const publicNavigation = navigationItems.map((item) => item.key === "activities" && programCategories.length ? { ...item, children: programCategories.slice(0, 5).map((category) => ({ key: `program-category-${category.id}`, slug: `activities/category/${category.slug}`, label: category.name })) } : item);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  const isActiveSection = (item) => item.children ? item.children.some((child) => slug === child.slug || slug.startsWith(`${child.slug}/`)) : slug === item.slug || (item.slug !== "" && slug.startsWith(`${item.slug}/`));
  const linkClass = (active) => `inline-flex items-center rounded-md px-2.5 py-3 text-[0.9375rem] font-bold transition-all duration-200 hover:-translate-y-px hover:bg-brand-secondary/10 hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary ${active ? "bg-brand-primary/[0.07] text-brand-primary" : "text-ink"}`;
  const phone = settings?.phone;
  const email = settings?.email;

  return <>
    <div className="bg-brand-primary text-white">
      <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-3 overflow-hidden px-4 text-[0.6875rem] font-semibold sm:h-9 sm:gap-5 sm:px-8 sm:text-xs lg:px-10 xl:px-6 2xl:px-0">
        {email && <a className="flex min-w-0 items-center gap-1.5 truncate transition-opacity hover:opacity-80" dir="ltr" href={`mailto:${email}`}><Mail aria-hidden="true" className="size-3 shrink-0" /><span className="truncate">{email}</span></a>}
        {phone && <a className="flex min-w-0 items-center gap-1.5 truncate border-s border-white/25 ps-3 transition-opacity hover:opacity-80 sm:ps-5" dir="ltr" href={`tel:+${phoneDigits(phone)}`}><Phone aria-hidden="true" className="size-3 shrink-0" /><span className="truncate">{phone}</span></a>}
      </div>
    </div>

    <header className="sticky top-0 z-40 border-b border-brand-primary/10 bg-white shadow-[0_0.4rem_1.25rem_var(--brand-primary-shadow-08)]">
      <div className="relative mx-auto flex h-[4.5rem] max-w-7xl items-center gap-4 px-4 sm:px-8 lg:h-[5.25rem] lg:px-10 xl:px-6 2xl:px-0">
        <Link to={localizedPath(locale)} aria-label="MHCO home" className="shrink-0"><MhcoLogo className="h-9 w-auto sm:h-10 lg:h-11" /></Link>

        <nav aria-label="Primary navigation" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 xl:flex">
          {publicNavigation.map((item) => item.children ? <NavigationDropdown key={item.key} item={item} locale={locale} slug={slug} active={isActiveSection(item)} allowParentNavigation={item.key === "activities"} triggerClassName={`${linkClass(isActiveSection(item))} gap-1`} /> : <Link key={item.key} to={localizedPath(locale, item.slug)} aria-current={isActiveSection(item) ? (slug === item.slug ? "page" : "location") : undefined} className={linkClass(item.key !== "home" && isActiveSection(item))}>{t(`navigation.${item.key}`)}</Link>)}
        </nav>

        <div className="ms-auto hidden items-center gap-2 xl:flex">
          <LanguageSwitcher light locale={locale} slug={slug} onNavigate={navigate} />
          {websiteOptions.showDonateButton && <Link to={localizedPath(locale, "contact-us")} className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-full bg-brand-secondary px-4 text-sm font-extrabold text-white transition hover:bg-[var(--brand-secondary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary">{t("donate")}</Link>}
        </div>

        <div className="ms-auto flex items-center gap-2 xl:hidden">
          <LanguageSwitcher compact light locale={locale} slug={slug} onNavigate={navigate} />
          <IconButton aria-label={t("menu.open")} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(true)} className="grid size-10 cursor-pointer place-items-center rounded-full bg-brand-primary text-white transition hover:bg-brand-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary" size="none" variant="unstyled"><Menu className="size-5" aria-hidden="true" /></IconButton>
        </div>
      </div>

      <div className={`fixed inset-0 z-40 bg-brand-primary/45 backdrop-blur-sm transition-opacity xl:hidden ${isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setIsMenuOpen(false)} />
      <aside inert={!isMenuOpen} aria-label="Mobile navigation" className={`fixed inset-y-0 end-0 z-50 flex w-[min(24rem,92vw)] flex-col bg-white shadow-2xl transition-transform duration-300 xl:hidden ${isMenuOpen ? "translate-x-0" : "translate-x-full rtl:-translate-x-full"}`}>
        <div className="bg-brand-primary px-5 py-6 text-white"><div className="flex items-center justify-between"><MhcoLogo className="h-10 w-auto brightness-0 invert" /><IconButton aria-label={t("menu.close")} onClick={() => setIsMenuOpen(false)} className="grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" size="none" variant="unstyled"><X className="size-5" /></IconButton></div></div>
        <nav className="ui-popover-scroll flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-4" aria-label="Mobile primary navigation">
          {publicNavigation.map((item) => item.children ? <NavigationDropdown key={`${item.key}-${isMenuOpen}`} item={item} locale={locale} slug={slug} mobile active={isActiveSection(item)} allowParentNavigation={item.key === "activities"} onNavigate={() => setIsMenuOpen(false)} triggerClassName={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-start text-[0.9375rem] font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary transition ${isActiveSection(item) ? "bg-brand-primary text-white shadow-sm" : "text-ink hover:bg-brand-secondary/10"}`} /> : <Link key={item.key} to={localizedPath(locale, item.slug)} aria-current={isActiveSection(item) ? (slug === item.slug ? "page" : "location") : undefined} onClick={() => setIsMenuOpen(false)} className={`rounded-xl px-4 py-3.5 text-[0.9375rem] font-extrabold transition ${isActiveSection(item) ? "bg-brand-primary text-white shadow-sm" : "text-ink hover:bg-brand-secondary/10 hover:text-brand-primary"}`}>{t(`navigation.${item.key}`)}</Link>)}
          {websiteOptions.showDonateButton && <div className="mt-auto border-t border-border pt-4"><Link to={localizedPath(locale, "contact-us")} onClick={() => setIsMenuOpen(false)} className="block rounded-xl bg-brand-secondary px-4 py-3.5 text-center text-sm font-extrabold text-white transition hover:bg-[var(--brand-secondary-hover)]">{t("donate")}</Link></div>}
        </nav>
      </aside>
    </header>
  </>;
}
