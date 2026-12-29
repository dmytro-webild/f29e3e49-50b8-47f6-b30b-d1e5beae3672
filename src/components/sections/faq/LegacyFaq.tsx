import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { useSiteLanguage } from "@/i18n/siteLanguageContext";

export default function LegacyFaq() {
  const { copy, setSelectedTopic } = useSiteLanguage();
  const [openIndex, setOpenIndex] = useState<number>(0);
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-border bg-card/55 py-[var(--section-space)]"
    >
      <div className="mx-auto grid w-[var(--container)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <p className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-accent">
            {copy.faq.label}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 text-[length:var(--text-h1)] font-medium leading-[1.06] text-foreground"
          >
            {copy.faq.title}
          </h2>
          <p className="mt-4 max-w-[26rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
            {copy.faq.description}
          </p>

          {/* Clean solid forest-green prompt card (no stock-photo overlay) */}
          <div className="mt-8 hidden rounded-[var(--radius-card)] bg-deep p-6 text-primary-foreground lg:block">
            <h3 className="font-serif text-[1.6rem] font-medium leading-tight text-primary-foreground">
              {copy.faq.cardTitle}
            </h3>
            <p className="mt-2 text-[0.9rem] leading-[1.55] text-deep-foreground">
              {copy.faq.cardBody}
            </p>
            <a
              href="#contact"
              onClick={() => setSelectedTopic("general")}
              className="btn-gold mt-5"
            >
              {copy.faq.cardCta}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <ul className="divide-y divide-border rounded-[var(--radius-card)] border border-border bg-background px-5 py-2 sm:px-7">
          {copy.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <li key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-start gap-4 py-5 text-left"
                >
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 pt-0.5 font-mono text-[0.78rem] font-medium tabular-nums text-accent"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 font-serif text-[1.35rem] font-medium leading-[1.25] text-foreground">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid size-7 shrink-0 place-items-center rounded-full border border-border text-foreground transition-transform duration-200 ${
                      isOpen ? "rotate-45 bg-foreground text-background border-foreground" : ""
                    }`}
                  >
                    <Plus size={14} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pl-10 pr-2 text-[0.94rem] leading-[1.6] text-muted-foreground sm:pr-10">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
