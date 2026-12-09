import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { socialNetworks, useFooterSettings, phoneDigits } from "../../content/footerSettingsContext";
import Skeleton from "../ui/Skeleton";

export default function ContactWays() {
  const { t, i18n } = useTranslation();
  const { settings, status } = useFooterSettings();
  const locale = ["en", "fa", "ps"].includes(i18n.resolvedLanguage) ? i18n.resolvedLanguage : "en";
  const loading = <Skeleton className="inline-block h-5 w-28 rounded-full" />;
  const ways = [
    { id: "phone", title: t("contact.ways.phoneTitle"), Icon: Phone, content: status === "loading" ? loading : settings?.phone && <a href={`tel:+${phoneDigits(settings.phone)}`} dir="ltr" className="transition hover:text-brand-primary focus-visible:outline focus-visible:outline-2">{settings.phone}</a> },
    { id: "email", title: t("contact.ways.emailTitle"), Icon: Mail, content: status === "loading" ? loading : settings?.email && <a href={`mailto:${settings.email}`} dir="ltr" className="transition hover:text-brand-primary focus-visible:outline focus-visible:outline-2">{settings.email}</a> },
    { id: "address", title: t("contact.ways.addressTitle"), Icon: MapPin, content: status === "loading" ? loading : <p>{settings?.translations?.[locale]?.address}</p> },
  ];

  return <section className="bg-white px-4 pb-20 pt-4 sm:px-6 lg:px-8 lg:pb-28 lg:pt-8" aria-labelledby="contact-ways-title">
    <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
      <div className="order-2 space-y-6 lg:order-1 lg:col-span-8 xl:col-span-9">
        {status === "error" && <p role="alert">{locale === "en" ? "Contact details could not be loaded." : locale === "fa" ? "اطلاعات تماس بارگذاری نشد." : "د اړیکې معلومات پورته نه شول."}</p>}
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {ways.map(({ id, title, Icon, content }) => <article key={id} className="group rounded-2xl border border-border bg-surface-muted p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-secondary/50 hover:bg-white hover:shadow-lg hover:shadow-brand-primary/10 sm:p-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-primary text-white shadow-md shadow-brand-primary/20 transition duration-300 group-hover:bg-brand-secondary"><Icon className="size-5" aria-hidden="true" /></span>
            <h3 className="mt-5 font-heading text-lg font-bold text-ink">{title}</h3>
            <div className="mt-2 text-sm leading-6 text-muted">{content}</div>
          </article>)}
        </div>
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-primary/10 bg-brand-primary px-5 py-4 text-center text-white sm:flex-row sm:px-6 sm:text-start">
          <p className="text-sm font-medium sm:text-base">{t("contact.ways.followSocial")}</p>
          <ul className="flex items-center gap-2 text-white">
            {socialNetworks.filter(({ key }) => settings?.[key]).map(({ key, label, iconUrl }) => <li className="group rounded-full bg-brand-primary p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-brand-secondary hover:shadow-md hover:shadow-brand-secondary/30" key={label}>
              <a aria-label={label} className="block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2" href={settings[key]} target="_blank" rel="noopener noreferrer">
                <img alt="" className="size-[1.125rem] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" height="18" src={iconUrl} width="18" />
              </a>
            </li>)}
          </ul>
        </div>
      </div>
      <div className="order-1 overflow-hidden rounded-2xl bg-brand-secondary p-7 text-white shadow-lg shadow-brand-secondary/20 lg:order-2 lg:col-span-4 xl:col-span-3 flex flex-col items-center justify-center">
        <span aria-hidden="true" className="mb-8 block h-px w-14 bg-white/70" />
        <p className="text-xl font-extrabold leading-tight sm:text-2xl">{t("contact.ways.title")}</p>
        <h2 id="contact-ways-title" className="mt-2 font-heading text-h3 font-extrabold leading-tight">{t("contact.ways.organization")}</h2>
      </div>
    </div>
  </section>;
}
