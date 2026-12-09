import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { footerContent } from "../../content/footerContent";
import { pageBySlug } from "../../config/site";
import { localizedPath } from "../../lib/localizedPath";
import { phoneDigits, socialNetworks, useFooterSettings } from "../../content/footerSettingsContext";
import Skeleton from "../ui/Skeleton";
import Button from "../ui/Button";
import Input from "../ui/Input";
import MhcoLogo from "../brand/MhcoLogo";
import { ChevronRight } from "lucide-react";

const exploreLinks = [pageBySlug[""], pageBySlug["about-us"], pageBySlug["projects/completed"], pageBySlug["success-story"], pageBySlug.reports];
const quickLinks = [pageBySlug.activities, pageBySlug.blog, pageBySlug.jobs, pageBySlug["contact-us"], pageBySlug.policies];

function FooterLinks({ items, locale }) {
  const { t } = useTranslation();

  return (
    <ul className="space-y-3 text-sm font-medium text-white/75">
      {items.map((item) => (
        <li key={item.key}>
          <Link
            className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-brand-secondary"
            to={localizedPath(locale, item.slug)}
          >
            <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-brand-secondary rtl:rotate-180" />
            {t(`navigation.${item.key}`)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer({ locale }) {
  const content = footerContent[locale] ?? footerContent.en;
  const { t } = useTranslation();
  const { settings, status } = useFooterSettings();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const whatsappNumber = phoneDigits(settings?.whatsapp_phone);

  function requestUpdates({ phone }) {
    if (status !== "ready" || !whatsappNumber) return;
    const message = `${content.newsletterMessage} ${phone.trim()}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <footer className="relative isolate space-y-10 bg-gradient-to-br from-[#071637] via-brand-primary to-[#0a255b] px-4 pb-6 pt-20 text-white sm:px-6 md:px-8 md:pb-8 md:pt-12 lg:px-16 lg:pb-10 lg:pt-20 xl:px-20 xl:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -start-28 bottom-10 size-80 rounded-full border border-white/10 bg-white/[0.03]" />
        <div className="absolute -end-24 top-20 size-72 rounded-full border border-brand-secondary/30 bg-brand-secondary/10 blur-[1px]" />
        <div className="absolute end-[18%] top-1/2 size-32 rotate-45 rounded-3xl border border-white/10 bg-white/[0.025]" />
        <div className="absolute start-[12%] top-1/3 h-px w-36 bg-gradient-to-r from-transparent via-brand-secondary/70 to-transparent" />
      </div>
      <div className="absolute -top-12 left-1/2 z-10 flex w-[calc(100%-2rem)] -translate-x-1/2 items-center justify-center text-white sm:w-auto md:-top-9 lg:-top-8">
        <form
          className="flex w-full flex-col items-center gap-3 rounded-2xl border border-white/80 bg-brand-primary p-4 shadow-lg shadow-brand-primary/15 sm:w-auto lg:flex-row lg:gap-10"
          noValidate
          onSubmit={handleSubmit(requestUpdates)}
        >
          <p className="shrink-0 text-center text-sm font-medium sm:text-base">
            {content.newsletterTitle}
          </p>
          <div className="w-full min-w-0 sm:w-72 lg:flex-none">
            <div className="relative">
            <label className="sr-only" htmlFor={`footer-phone-${locale}`}>
              {content.newsletterPlaceholder}
            </label>
            <Input
              className={`w-full rounded-lg border border-transparent bg-white py-2 text-left text-sm text-ink outline-none ring-brand-secondary transition-shadow duration-200 hover:ring-2 focus:ring-2 ${locale === "en" ? "pl-3 pr-24 placeholder:text-left" : "pl-24 pr-3 placeholder:text-right"}`}
              id={`footer-phone-${locale}`}
              autoComplete="tel"
              dir="ltr"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `footer-phone-error-${locale}` : undefined}
              required
              placeholder={content.newsletterPlaceholder}
              type="tel"
              {...register("phone", { validate: (value) => {
                const digits = phoneDigits(value);
                return /^\+?[0-9 ()-]+$/.test(value ?? "") && digits.length >= 8 && digits.length <= 15 || content.newsletterPhoneError;
              } })}
            />
            <Button
              className="absolute end-1 top-1/2 -translate-y-1/2 rounded-md bg-brand-secondary px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-secondary-hover)] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-primary disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={status !== "ready" || !whatsappNumber}
              aria-label={content.newsletterAction}
              size="none"
              variant="unstyled"
            >
              {content.newsletterButton}
            </Button>
            </div>
            {errors.phone && <p id={`footer-phone-error-${locale}`} role="alert" className="mt-1 text-xs text-white">{errors.phone.message}</p>}
            {status === "error" && <p role="status" className="mt-1 text-xs text-white">{content.newsletterUnavailable}</p>}
          </div>
        </form>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 border-b border-white/15 pb-10 lg:grid-cols-[1fr_1.35fr_1fr] lg:items-start lg:gap-14 lg:pb-14" dir="ltr">
        <div className="space-y-4 lg:justify-self-start" dir={locale === "en" ? "ltr" : "rtl"}>
          <h2 className="font-heading text-lg font-extrabold text-white">
            {content.exploreTitle}
          </h2>
          <FooterLinks items={exploreLinks} locale={locale} />
        </div>

        <div className="flex flex-col space-y-5 rounded-2xl border border-white/15 bg-white/[0.075] p-6 shadow-xl shadow-black/10 backdrop-blur-sm lg:items-center lg:justify-center lg:text-center" dir={locale === "en" ? "ltr" : "rtl"}>
          <Link aria-label="MHCO home" to={localizedPath(locale)}>
            <MhcoLogo className="w-32 brightness-0 invert xl:w-36" />
          </Link>
          <p className="max-w-md text-sm leading-7 text-white/75 lg:text-base">
            {status === "loading" ? <Skeleton className="inline-block h-6 w-64 max-w-full" /> : status === "error" && !settings ? <span role="status">{locale === "en" ? "Footer information could not be loaded." : locale === "fa" ? "اطلاعات پاورقی بارگذاری نشد." : "د پاورقۍ معلومات پورته نه شول."}</span> : settings?.translations?.[locale]?.description}
          </p>
          {(settings?.phone || settings?.email) && (
            <div className="flex flex-col gap-2 text-sm text-white/75 lg:items-center">
              {settings.phone && (
                <p>{t("contact.ways.phoneTitle")}: {" "}<a className="text-white hover:text-brand-secondary hover:underline" dir="ltr" href={`tel:+${phoneDigits(settings.phone)}`}>{settings.phone}</a></p>
              )}
              {settings.email && (
                <p>{t("contact.ways.emailTitle")}: {" "}<a className="break-all text-white hover:text-brand-secondary hover:underline" dir="ltr" href={`mailto:${settings.email}`}>{settings.email}</a></p>
              )}
            </div>
          )}
          <ul aria-busy={status === "loading"} className="flex min-h-8 items-center gap-2 text-white">
            {status === "loading" && <li><Skeleton className="h-8 w-32" /></li>}
            {socialNetworks.filter(({ key }) => settings?.[key]).map(({ key, label, iconUrl }) => (
              <li
                className="group rounded-full border border-white/15 bg-white/10 p-2 transition-all duration-300 hover:-translate-y-1 hover:border-brand-secondary hover:bg-brand-secondary"
                key={label}
              >
                <a
                  aria-label={label}
                  className="block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2"
                  href={settings[key]}
                  target="_blank" rel="noopener noreferrer"
                >
                  <img
                    alt=""
                    className="size-[1.125rem] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                    height="18"
                    src={iconUrl}
                    width="18"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 lg:justify-self-end" dir={locale === "en" ? "ltr" : "rtl"}>
          <h2 className="font-heading text-lg font-extrabold text-white">
            {content.quickLinksTitle}
          </h2>
          <FooterLinks items={quickLinks} locale={locale} />
        </div>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center text-xs text-white/60 sm:text-sm md:flex-row md:text-start">
        <p>
          © {new Date().getFullYear()} {content.mhco}. {content.copyright}
        </p>
        <p>
          {content.developedBy}{" "}
          <a
            className="font-semibold text-white underline decoration-brand-secondary/0 underline-offset-4 transition-all duration-200 hover:text-brand-secondary hover:decoration-brand-secondary focus:outline-none focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-brand-secondary"
            href="https://asantech.net"
            rel="noreferrer"
            target="_blank"
          >
            Asan Tech
          </a>
        </p>
      </div>
    </footer>
  );
}
