import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Globe, X } from "lucide-react";
import { LANGUAGES, getCopy, isValidLangCode, type LangCode } from "@/i18n/translations";
import type { EnquiryTopic } from "@/utils/appLinks";
import LegacyGrailMark from "@/components/brand/LegacyGrailMark";
import { SiteContext } from "@/i18n/siteLanguageContext";

const STORAGE_KEY = "legacy_grail_lang";

function readInitialLang(): { lang: LangCode; needsArrivalPicker: boolean } {
  if (typeof window === "undefined") {
    return { lang: "en", needsArrivalPicker: false };
  }
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang")?.toLowerCase();
  if (isValidLangCode(urlLang)) {
    return { lang: urlLang, needsArrivalPicker: false };
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLangCode(saved)) {
      return { lang: saved, needsArrivalPicker: false };
    }
  } catch {
    // ignore storage access issues
  }
  return { lang: "en", needsArrivalPicker: true };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const initial = useState(readInitialLang)[0];
  const [lang, setLangState] = useState<LangCode>(initial.lang);
  const [showPicker, setShowPicker] = useState<boolean>(initial.needsArrivalPicker);
  const [selectedTopic, setSelectedTopic] = useState<EnquiryTopic>("general");
  const reduce = useReducedMotion();

  const applyLang = useCallback((code: LangCode, closeModal = true) => {
    setLangState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // ignore storage errors
    }
    try {
      document.documentElement.lang = code;
      const url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore URL update issues
    }
    if (closeModal) setShowPicker(false);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!showPicker) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") applyLang(lang, true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showPicker, lang, applyLang]);

  const copy = getCopy(lang);

  return (
    <SiteContext.Provider
      value={{
        lang,
        setLang: (code) => applyLang(code, true),
        copy,
        openLanguagePicker: () => setShowPicker(true),
        selectedTopic,
        setSelectedTopic,
      }}
    >
      {children}

      <AnimatePresence>
        {showPicker && (
          <motion.div
            key="arrival-lang-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lang-picker-title"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f241c]/45 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[34rem] rounded-[var(--radius-card)] border border-border bg-background p-6 text-foreground shadow-2xl sm:p-8"
            >
              <button
                type="button"
                aria-label={copy.nav.close}
                onClick={() => applyLang(lang, true)}
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
              >
                <X size={16} aria-hidden="true" />
              </button>

              <div className="flex items-center gap-3">
                <LegacyGrailMark className="size-9 shrink-0 text-accent" />
                <div>
                  <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-accent">
                    {copy.arrival.eyebrow}
                  </p>
                  <h2
                    id="lang-picker-title"
                    className="mt-0.5 text-[length:var(--text-h2)] font-medium text-foreground"
                  >
                    {copy.arrival.title}
                  </h2>
                </div>
              </div>

              <p className="mt-3 text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                {copy.arrival.subtitle}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {LANGUAGES.map((item) => {
                  const active = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => applyLang(item.code, true)}
                      className={`flex min-h-[2.75rem] items-center justify-center rounded-lg border px-3 py-2 text-center text-[length:var(--text-small)] transition-colors ${
                        active
                          ? "border-foreground bg-foreground text-background font-medium"
                          : "border-border bg-card text-foreground hover:border-accent/60 hover:bg-secondary"
                      }`}
                    >
                      {item.nativeLabel}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] text-muted-foreground">
                  <Globe size={13} aria-hidden="true" />
                  11 SA official languages
                </span>
                <button
                  type="button"
                  onClick={() => applyLang(lang, true)}
                  className="btn-primary rounded-full px-5"
                >
                  {copy.arrival.continueLabel}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SiteContext.Provider>
  );
}
