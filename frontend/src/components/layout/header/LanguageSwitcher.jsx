import { useEffect, useRef, useState } from "react";
import ReactCountryFlag from "react-country-flag";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { localeMetadata, supportedLocales } from "../../../config/site";
import { localizedPath } from "../../../lib/localizedPath";
import Button from "../../ui/Button";

const localeCodes = { en: "EN", fa: "DR", ps: "PS" };

export default function LanguageSwitcher({ compact = false, locale, slug, onNavigate }) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) setIsOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const currentLanguage = localeMetadata[locale];
  return (
    <div ref={menuRef} className="relative">
      <Button
        aria-label={t("languageMenu")}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-1 rounded-full p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        size="none"
        variant="unstyled"
      >
        <span className={`block shrink-0 overflow-hidden rounded-full ${compact ? "size-7 sm:size-8" : "size-8 lg:size-7"}`}>
          <ReactCountryFlag
            countryCode={currentLanguage.flag}
            svg
            aria-label=""
            className="block size-full object-cover"
            style={{ height: "100%", width: "100%" }}
          />
        </span>
        {!compact && <span dir="ltr" className="hidden text-xs font-bold tracking-wide text-ink lg:inline">{localeCodes[locale]}</span>}
        <ChevronDown aria-hidden="true" className={`size-3.5 text-ink transition-transform duration-200 ease-out ${isOpen ? "rotate-180" : "rotate-0"}`} />
      </Button>

      <div
        role="menu"
        aria-label={t("languageMenu")}
        className={`ui-popover absolute end-0 top-[calc(100%+0.65rem)] z-50 w-52 overflow-hidden rounded-md border border-brand-primary/10 bg-white p-1.5 shadow-[0_1.25rem_2.75rem_rgba(19,48,102,0.18)] ${
          isOpen ? "ui-popover--open" : "ui-popover--closed"
        }`}
      >
        {supportedLocales.map((language) => {
          const isCurrent = language === locale;
          return (
            <Button
              key={language}
              role="menuitem"
              aria-label={t(`languages.${language}`)}
              onClick={() => {
                setIsOpen(false);
                onNavigate(localizedPath(language, slug));
              }}
                className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-start text-sm font-bold transition ${
                isCurrent
                  ? "bg-brand-primary text-white"
                  : "text-ink hover:bg-brand-secondary/10 hover:text-brand-primary"
              }`}
              size="none"
              variant="unstyled"
            >
              <ReactCountryFlag
                countryCode={localeMetadata[language].flag}
                svg
                aria-label=""
                className="size-4 rounded-full object-cover lg:size-[1.125rem]"
              />
              <span className="flex-1">{t(`languages.${language}`)}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
