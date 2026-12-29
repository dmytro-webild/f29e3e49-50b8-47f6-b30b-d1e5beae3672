import { Globe } from "lucide-react";
import LegacyGrailMark from "@/components/brand/LegacyGrailMark";
import { useSiteLanguage } from "@/i18n/siteLanguageContext";
import { LANGUAGES } from "@/i18n/translations";
import { getLoginHref, getRootsHref, isAppConfigured } from "@/utils/appLinks";

export default function LegacyFooter() {
  const { lang, copy, openLanguagePicker } = useSiteLanguage();
  const currentLang = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto w-[var(--container)] py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <a href="#hero" className="inline-flex items-center gap-2.5 text-foreground">
              <LegacyGrailMark className="size-8 text-accent" />
              <span className="font-serif text-[1.18rem] font-medium uppercase tracking-[0.14em]">
                Legacy Grail
              </span>
            </a>
            <p className="mt-3 max-w-[22rem] text-[0.9rem] leading-[1.6] text-muted-foreground">
              {copy.footer.description}
            </p>
            <button
              type="button"
              onClick={openLanguagePicker}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[0.78rem] text-foreground transition-colors hover:border-accent"
            >
              <Globe size={14} className="text-accent" aria-hidden="true" />
              <span>{currentLang.nativeLabel}</span>
            </button>
          </div>

          <div>
            <h3 className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-accent">
              {copy.footer.linksTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-[0.9rem]">
              <li>
                <a href="#tree-artwork" className="text-muted-foreground transition-colors hover:text-foreground">
                  {copy.nav.familyTree}
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-muted-foreground transition-colors hover:text-foreground">
                  {copy.nav.membership}
                </a>
              </li>
              <li>
                <a href="#studio" className="text-muted-foreground transition-colors hover:text-foreground">
                  {copy.nav.studio}
                </a>
              </li>
              <li>
                <a href="#faq" className="text-muted-foreground transition-colors hover:text-foreground">
                  {copy.nav.faq}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-accent">
              {copy.footer.accountTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-[0.9rem]">
              <li>
                <a
                  href={getLoginHref(lang)}
                  data-same-tab={isAppConfigured ? "true" : undefined}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {copy.footer.signIn}
                </a>
              </li>
              <li>
                <a
                  href={getRootsHref(lang)}
                  data-same-tab={isAppConfigured ? "true" : undefined}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {copy.footer.register}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground transition-colors hover:text-foreground">
                  {copy.contact.eyebrow}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-accent">
              {copy.footer.legalTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-[0.9rem]">
              <li>
                <a href="#faq" className="text-muted-foreground transition-colors hover:text-foreground">
                  {copy.footer.privacy}
                </a>
              </li>
              <li>
                <a href="#faq" className="text-muted-foreground transition-colors hover:text-foreground">
                  {copy.footer.dataSecurity}
                </a>
              </li>
              <li>
                <a href="#faq" className="text-muted-foreground transition-colors hover:text-foreground">
                  {copy.footer.terms}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Minimal concept baseline bar matching reference bottom line */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 font-mono text-[0.74rem] text-muted-foreground sm:flex-row sm:items-center">
          <p className="uppercase tracking-[0.12em] text-foreground">
            Legacy Grail <span className="mx-2 text-muted-foreground">/</span> {copy.footer.copyright}
          </p>
          <p>{copy.footer.conceptNote}</p>
        </div>
      </div>
    </footer>
  );
}
