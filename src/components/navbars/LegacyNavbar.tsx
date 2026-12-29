import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import LegacyGrailMark from "@/components/brand/LegacyGrailMark";
import { useSiteLanguage } from "@/i18n/siteLanguageContext";
import { LANGUAGES } from "@/i18n/translations";
import { getLoginHref, isAppConfigured } from "@/utils/appLinks";

export default function LegacyNavbar() {
  const { lang, setLang, copy, setSelectedTopic } = useSiteLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#tree-artwork");
  const langRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const currentLang = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
  const loginHref = getLoginHref(lang);

  const navItems = [
    { href: "#tree-artwork", label: copy.nav.familyTree },
    { href: "#pricing", label: copy.nav.membership },
    { href: "#studio", label: copy.nav.studio },
    { href: "#faq", label: copy.nav.faq },
  ];

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLangOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  useEffect(() => {
    const sections = ["tree-artwork", "pricing", "studio", "faq"];
    const onScroll = () => {
      const y = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= y) {
          setActiveHash(`#${sections[i]}`);
          return;
        }
      }
      setActiveHash("#tree-artwork");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] w-[var(--container)] items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#hero"
          className="inline-flex shrink-0 items-center gap-2.5 text-foreground transition-opacity hover:opacity-85"
        >
          <LegacyGrailMark className="size-8 text-accent sm:size-9" />
          <span className="font-serif text-[1.15rem] font-medium uppercase tracking-[0.14em] text-foreground sm:text-[1.28rem]">
            Legacy Grail
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHash(item.href)}
                className={`relative py-2 font-mono text-[0.875rem] transition-colors ${
                  isActive ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-4 lg:flex">
          <div ref={langRef} className="relative">
            <button
              type="button"
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              onClick={() => setLangOpen((prev) => !prev)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 font-mono text-[0.84rem] text-foreground transition-colors hover:bg-card"
            >
              <Globe size={15} className="text-accent" aria-hidden="true" />
              <span>{currentLang.nativeLabel}</span>
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={`transition-transform ${langOpen ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  role="listbox"
                  aria-label={copy.nav.language}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 grid w-[15.5rem] grid-cols-1 gap-0.5 rounded-[var(--radius)] border border-border bg-background p-1.5 shadow-lg"
                >
                  {LANGUAGES.map((item) => {
                    const active = item.code === lang;
                    return (
                      <li key={item.code}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setLang(item.code);
                            setLangOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left font-mono text-[0.82rem] transition-colors ${
                            active
                              ? "bg-foreground font-medium text-background"
                              : "text-foreground hover:bg-card"
                          }`}
                        >
                          <span>{item.nativeLabel}</span>
                          <span className={`text-[0.7rem] uppercase ${active ? "text-background/75" : "text-muted-foreground"}`}>
                            {item.code}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <a
            href={loginHref}
            data-same-tab={isAppConfigured ? "true" : undefined}
            onClick={() => {
              if (!isAppConfigured) setSelectedTopic("general");
            }}
            className="inline-flex min-h-[2.65rem] items-center justify-center rounded-full border border-foreground/75 px-6 font-mono text-[0.84rem] font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            {copy.nav.signIn}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            aria-label={copy.nav.language}
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-10 items-center gap-1 rounded-full border border-border bg-card px-2.5 font-mono text-[0.78rem] text-foreground"
          >
            <Globe size={14} className="text-accent" aria-hidden="true" />
            <span className="uppercase">{currentLang.code}</span>
          </button>
          <button
            type="button"
            aria-label={menuOpen ? copy.nav.close : copy.nav.menu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid size-10 place-items-center rounded-full border border-border text-foreground"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="mx-auto w-[var(--container)] py-5">
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHash(item.href);
                      setMenuOpen(false);
                    }}
                    className="rounded-lg px-3 py-3 font-serif text-[1.45rem] font-medium text-foreground transition-colors hover:bg-card"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-4 border-t border-border pt-4">
                <p className="px-1 font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {copy.nav.language}
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {LANGUAGES.map((item) => {
                    const active = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLang(item.code);
                          setMenuOpen(false);
                        }}
                        className={`min-h-[2.5rem] rounded-lg border px-2.5 text-center font-mono text-[0.78rem] transition-colors ${
                          active
                            ? "border-foreground bg-foreground font-medium text-background"
                            : "border-border bg-card text-foreground"
                        }`}
                      >
                        {item.nativeLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={loginHref}
                  data-same-tab={isAppConfigured ? "true" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="btn-secondary w-full"
                >
                  {copy.nav.signIn}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
