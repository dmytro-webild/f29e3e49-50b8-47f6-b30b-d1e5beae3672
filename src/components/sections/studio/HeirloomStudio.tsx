import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";
import { useSiteLanguage } from "@/i18n/siteLanguageContext";
import { getStudioRequestHref, isAppConfigured, type StudioService } from "@/utils/appLinks";

const STUDIO_IMAGES: Record<StudioService, { src: string; alt: string }> = {
  portrait: {
    src: "photo://framed botanical tree artwork hanging on a warm cream wall above a wooden console table",
    alt: "Example of a framed Living Tree Portrait on a warm wall",
  },
  lineage: {
    src: "photo://vintage archival handwritten family letters and historical photographs neatly laid on linen table",
    alt: "Example of archival family research notes and historical records",
  },
  praises: {
    src: "photo://open handmade cotton paper journal with calligraphy pen resting on warm oak table",
    alt: "Example of documented family praises bound on warm cotton paper",
  },
  song: {
    src: "photo://acoustic guitar resting beside printed lyric sheet on warm sunlit wooden bench",
    alt: "Example of an original family praise song lyric sheet and acoustic instrument",
  },
};

export default function HeirloomStudio() {
  const { lang, copy, setSelectedTopic } = useSiteLanguage();
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const, delay },
  });

  return (
    <section
      aria-labelledby="studio-heading"
      className="border-t border-border bg-background pb-[var(--section-space)] pt-[clamp(3rem,5vw,4.75rem)]"
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Heading row matching reference */}
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
          <motion.h2
            id="studio-heading"
            {...rise(0)}
            className="text-[length:var(--text-h1)] font-medium leading-[1.04] text-foreground"
          >
            {copy.studio.title}
          </motion.h2>

          <motion.div {...rise(0.06)} className="lg:text-right">
            <p className="font-mono text-[0.9rem] font-semibold text-foreground">
              {copy.studio.subtitle}
            </p>
            <p className="mt-1 text-[0.95rem] text-muted-foreground">
              {copy.studio.giftLine}
            </p>
          </motion.div>
        </div>

        {/* Finished-work commission rows matching reference table rhythm */}
        <div className="divide-y divide-border">
          {copy.studio.items.map((item, idx) => {
            const href = getStudioRequestHref(item.service, lang);
            const media = STUDIO_IMAGES[item.service];
            return (
              <motion.article
                key={item.service}
                {...rise(0.05 * idx)}
                className="grid gap-5 py-6 sm:grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[4.75rem_minmax(0,1.15fr)_minmax(0,1.85fr)_6.25rem_auto] lg:items-center lg:gap-4 lg:py-7 xl:grid-cols-[5.5rem_minmax(0,1.25fr)_minmax(0,1.8fr)_7.5rem_auto] xl:gap-6"
              >
                {/* Example thumbnail of finished work */}
                <div className="hidden aspect-[4/3] w-20 overflow-hidden rounded-lg border border-border bg-card sm:block lg:w-full">
                  <Media
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Number + title */}
                <div className="flex items-baseline gap-3.5">
                  <span className="font-mono text-[0.78rem] font-medium tabular-nums text-accent">
                    {item.num}
                  </span>
                  <h3 className="font-serif text-[1.6rem] font-medium leading-[1.1] text-foreground">
                    {item.title}
                  </h3>
                </div>

                {/* Mobile thumbnail + concise description (no checklist) */}
                <div className="flex items-start gap-4 sm:col-span-2 lg:col-span-1">
                  <div className="aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg border border-border bg-card sm:hidden">
                    <Media
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="text-[0.9rem] leading-[1.55] text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                {/* Price + Request a quote link */}
                <div className="flex items-center justify-between gap-4 sm:col-span-2 lg:contents">
                  <p className="font-mono text-[0.94rem] font-semibold tabular-nums text-foreground lg:text-right">
                    {item.price}
                  </p>

                  <a
                    href={href}
                    data-same-tab={isAppConfigured ? "true" : undefined}
                    onClick={() => {
                      if (!isAppConfigured) setSelectedTopic(item.service);
                    }}
                    className="inline-flex min-h-[2.4rem] items-center gap-1.5 whitespace-nowrap font-mono text-[0.84rem] font-semibold text-accent transition-colors hover:text-foreground lg:justify-end"
                  >
                    <span>{copy.studio.requestQuote}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Warm South African multigenerational gift feature banner */}
        <motion.div
          {...rise(0.18)}
          className="mt-10 overflow-hidden rounded-[var(--radius-card)] border border-border bg-card"
        >
          <div className="grid items-center md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div className="p-6 sm:p-9 lg:p-11">
              <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-accent">
                {copy.studio.giftEyebrow}
              </p>
              <h3 className="mt-3 font-serif text-[clamp(1.75rem,1.4rem+1.2vw,2.4rem)] font-medium leading-[1.12] text-foreground">
                {copy.studio.giftLine}
              </h3>
              <p className="mt-3 max-w-[30rem] text-[0.95rem] leading-[1.6] text-muted-foreground">
                {copy.studio.giftBody}
              </p>
              <a
                href={getStudioRequestHref("portrait", lang)}
                data-same-tab={isAppConfigured ? "true" : undefined}
                onClick={() => {
                  if (!isAppConfigured) setSelectedTopic("portrait");
                }}
                className="btn-primary mt-6 w-full sm:w-auto"
              >
                {copy.studio.requestQuote}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="aspect-[16/10] h-full w-full overflow-hidden md:aspect-auto md:min-h-[18rem]">
              <Media
                src="photo://joyful multigenerational South African family grandmother parents and granddaughter looking at framed family photo together in warm living room"
                alt="Multigenerational South African family sharing a framed portrait together at home"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
