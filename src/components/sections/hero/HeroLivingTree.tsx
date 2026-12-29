import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";
import UmbrellaThornArtwork from "@/components/sections/artwork/UmbrellaThornArtwork";
import { useSiteLanguage } from "@/i18n/siteLanguageContext";
import { getRootsHref, isAppConfigured } from "@/utils/appLinks";

export default function HeroLivingTree() {
  const { lang, copy, setSelectedTopic } = useSiteLanguage();
  const reduce = useReducedMotion();
  const rootsHref = getRootsHref(lang);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const, delay },
  });

  return (
    <section
      aria-label="Legacy Grail hero"
      className="bg-background pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pt-14"
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          {/* Left editorial headline */}
          <div className="max-w-[32rem]">
            <motion.p
              {...rise(0)}
              className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-accent"
            >
              {copy.hero.eyebrow}
            </motion.p>

            <motion.h1
              {...rise(0.06)}
              className="mt-4 text-[length:var(--text-display)] font-medium leading-[0.98] tracking-[-0.025em] text-foreground"
            >
              <span className="block">{copy.hero.titleLine1}</span>
              <span className="block italic text-foreground">{copy.hero.titleLine2}</span>
            </motion.h1>

            <motion.p
              {...rise(0.14)}
              className="mt-6 max-w-[26rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
            >
              {copy.hero.subtitle}
            </motion.p>

            <motion.div
              {...rise(0.2)}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            >
              <a
                href={rootsHref}
                data-same-tab={isAppConfigured ? "true" : undefined}
                onClick={() => {
                  if (!isAppConfigured) setSelectedTopic("roots");
                }}
                className="btn-primary min-h-[3.1rem] w-full px-7 text-[0.9rem] sm:w-auto"
              >
                {copy.hero.primaryCta}
              </a>

              <a
                href="#tree-artwork"
                className="inline-flex min-h-[2.85rem] items-center justify-center gap-2 font-mono text-[0.875rem] font-medium text-foreground transition-colors hover:text-accent sm:justify-start"
              >
                <span>{copy.hero.secondaryCta}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.p
              {...rise(0.26)}
              className="mt-4 font-mono text-[0.78rem] text-muted-foreground"
            >
              {copy.hero.note}
            </motion.p>
          </div>

          {/* Right: Framed family tree inside a warm contemporary South African home */}
          <motion.div {...rise(0.12)} className="min-w-0">
            <div className="relative overflow-hidden rounded-[var(--radius-image)] border border-border bg-[#ded5c4]">
              {/* Soft warm South African plaster living room background */}
              <div className="relative aspect-[16/11] w-full sm:aspect-[16/10.6]">
                <Media
                  src="photo://warm sunlit contemporary South African living room with textured cream plaster wall and wooden sideboard"
                  alt="Warm sunlit contemporary South African living room wall"
                  className="h-full w-full object-cover object-bottom opacity-85"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#ebe2d2]/45 via-[#e5dbc8]/25 to-[#2b2016]/18"
                />

                {/* Walnut-framed heirloom family tree print mounted on the wall */}
                <div
                  className="absolute inset-x-[8%] top-[8%] bottom-[13%] flex items-center justify-center sm:inset-x-[9%] sm:top-[8%] sm:bottom-[13%]"
                  style={{ containerType: "size" }}
                >
                  <div
                    className="walnut-frame [--frame-pad:20px] rounded-[3px] border-[7px] border-[#5f432b] bg-[#3f2c1c] p-[3px] sm:[--frame-pad:28px] sm:border-[10px] sm:p-[4px]"
                    style={{
                      width: "min(100cqw, calc((100cqh - var(--frame-pad)) * 1000 / 660 + var(--frame-pad)))",
                    }}
                  >
                    <UmbrellaThornArtwork
                      familyTitle={copy.artwork.frameLabel}
                      sampleLabel={copy.artwork.sampleSubtitle}
                      showQrCorner={true}
                      compact={true}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex flex-col justify-between gap-1 text-[0.8rem] text-muted-foreground sm:flex-row sm:items-center">
              <p className="font-serif text-[0.94rem] italic text-foreground/85">
                {copy.hero.captionLeft}
              </p>
              <p className="font-mono text-[0.76rem] text-muted-foreground">
                {copy.hero.captionRight}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Dark forest-green 3-step banner matching reference */}
        <motion.div
          {...rise(0.28)}
          className="mt-10 rounded-[var(--radius-card)] bg-deep px-6 py-7 text-primary-foreground sm:mt-12 sm:px-9 sm:py-8"
        >
          <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
            {copy.hero.steps.map((step, index) => (
              <li
                key={step.num}
                className={`${
                  index > 0 ? "border-t border-primary-foreground/15 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0" : ""
                }`}
              >
                <p className="font-mono text-[0.76rem] font-medium tracking-[0.08em] text-[#d5b16c]">
                  {step.num}
                </p>
                <h2 className="mt-1.5 font-serif text-[1.55rem] font-medium leading-[1.12] text-primary-foreground">
                  {step.title}
                </h2>
                <p className="mt-2 text-[0.88rem] leading-[1.55] text-deep-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
