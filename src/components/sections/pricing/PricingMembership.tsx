import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { useSiteLanguage } from "@/i18n/siteLanguageContext";
import {
  getFamilyHref,
  getRootsHref,
  isAppConfigured,
  type BillingCycle,
} from "@/utils/appLinks";

export default function PricingMembership() {
  const { lang, copy, setSelectedTopic } = useSiteLanguage();
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const reduce = useReducedMotion();

  const rootsHref = getRootsHref(lang);
  const familyHref = getFamilyHref(billing, lang);
  const isAnnual = billing === "annual";

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const, delay },
  });

  return (
    <section
      aria-labelledby="pricing-heading"
      className="border-t border-border bg-background py-[var(--section-space)]"
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Heading row matching reference */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div {...rise(0)}>
            <h2
              id="pricing-heading"
              className="text-[length:var(--text-h1)] font-medium leading-[1.04] text-foreground"
            >
              {copy.pricing.title}
            </h2>
          </motion.div>

          <motion.div
            {...rise(0.06)}
            className="max-w-[26rem] text-[0.95rem] leading-[1.55] text-muted-foreground lg:text-right"
          >
            <p>{copy.pricing.lead1}</p>
            <p>{copy.pricing.lead2}</p>
          </motion.div>
        </div>

        {/* Billing cycle switch */}
        <motion.div {...rise(0.1)} className="mt-7 flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label={copy.pricing.billingAriaLabel}
            className="inline-flex rounded-full border border-border bg-card p-1"
          >
            <button
              type="button"
              aria-pressed={!isAnnual}
              onClick={() => setBilling("monthly")}
              className={`min-h-[2.35rem] rounded-full px-5 font-mono text-[0.82rem] font-medium transition-colors ${
                !isAnnual
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {copy.pricing.monthlyLabel}
            </button>
            <button
              type="button"
              aria-pressed={isAnnual}
              onClick={() => setBilling("annual")}
              className={`inline-flex min-h-[2.35rem] items-center gap-2 rounded-full px-5 font-mono text-[0.82rem] font-medium transition-colors ${
                isAnnual
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>{copy.pricing.annualLabel}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[0.7rem] font-semibold ${
                  isAnnual
                    ? "bg-[#d5b16c] text-[#113b2e]"
                    : "bg-[#d5b16c]/35 text-[#6b4f1a]"
                }`}
              >
                {copy.pricing.saveTag}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Two solid membership cards — zero stock-photo overlays */}
        <div className="mt-6 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {/* ROOTS card (solid warm ivory surface) */}
          <motion.article
            {...rise(0.12)}
            className="flex flex-col rounded-[var(--radius-card)] border border-border bg-card p-6 sm:p-8"
          >
            <p className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-accent">
              {copy.pricing.roots.eyebrow}
            </p>

            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <p className="font-serif text-[3.1rem] font-medium leading-none tracking-[-0.02em] text-foreground tabular-nums sm:text-[3.5rem]">
                {copy.pricing.roots.price}
              </p>
              <p className="font-mono text-[0.86rem] text-muted-foreground">
                {copy.pricing.roots.note}
              </p>
            </div>

            <ul className="mt-6 flex-1 space-y-3">
              {copy.pricing.roots.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-[0.94rem] leading-[1.5] text-foreground/90"
                >
                  <Check
                    size={16}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-accent"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={rootsHref}
                data-same-tab={isAppConfigured ? "true" : undefined}
                onClick={() => {
                  if (!isAppConfigured) setSelectedTopic("roots");
                }}
                className="btn-primary w-full sm:w-auto sm:min-w-[13rem]"
              >
                {copy.pricing.roots.cta}
              </a>
            </div>
          </motion.article>

          {/* FAMILY card (solid deep forest green surface) */}
          <motion.article
            {...rise(0.18)}
            className="flex flex-col rounded-[var(--radius-card)] border border-deep bg-deep p-6 text-primary-foreground sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-[#d5b16c]">
                {copy.pricing.family.eyebrow}
              </p>
              <p className="font-mono text-[0.8rem] font-medium text-[#d5b16c]">
                {isAnnual
                  ? copy.pricing.family.annualSavingBadge
                  : copy.pricing.family.annualHint}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <p className="font-serif text-[3.1rem] font-medium leading-none tracking-[-0.02em] text-primary-foreground tabular-nums sm:text-[3.5rem]">
                {isAnnual
                  ? copy.pricing.family.priceAnnual
                  : copy.pricing.family.priceMonthly}
              </p>
              <p className="font-mono text-[0.86rem] text-deep-foreground">
                {isAnnual
                  ? copy.pricing.family.periodAnnual
                  : copy.pricing.family.periodMonthly}
              </p>
            </div>

            {isAnnual && (
              <p className="mt-2 font-mono text-[0.78rem] text-[#e7cf98]">
                {copy.pricing.family.annualTotalLine}
              </p>
            )}

            <ul className="mt-6 flex-1 space-y-3">
              {copy.pricing.family.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-[0.94rem] leading-[1.5] text-primary-foreground/95"
                >
                  <Check
                    size={16}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-[#d5b16c]"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={familyHref}
                data-same-tab={isAppConfigured ? "true" : undefined}
                onClick={() => {
                  if (!isAppConfigured) {
                    setSelectedTopic(isAnnual ? "family-annual" : "family-monthly");
                  }
                }}
                className="btn-gold w-full sm:w-auto sm:min-w-[13rem]"
              >
                {isAppConfigured
                  ? copy.pricing.family.ctaLive
                  : copy.pricing.family.ctaPending}
              </a>

              {!isAppConfigured && (
                <p className="font-mono text-[0.74rem] text-deep-foreground">
                  {copy.pricing.family.pendingNote}
                </p>
              )}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
