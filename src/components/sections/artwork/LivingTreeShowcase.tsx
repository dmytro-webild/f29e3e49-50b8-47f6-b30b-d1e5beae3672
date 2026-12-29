import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, BookOpen, List, Lock, QrCode, TreePine } from "lucide-react";
import Media from "@/components/kit/Media";
import UmbrellaThornArtwork from "@/components/sections/artwork/UmbrellaThornArtwork";
import { SAMPLE_FAMILY_MEMBERS, type SampleMember } from "@/data/sampleTree";
import { useSiteLanguage } from "@/i18n/siteLanguageContext";

export default function LivingTreeShowcase() {
  const { copy } = useSiteLanguage();
  const [selectedId, setSelectedId] = useState<string>("thandi");
  const [viewMode, setViewMode] = useState<"tree" | "list">("tree");
  const reduce = useReducedMotion();

  const selectedMember: SampleMember =
    SAMPLE_FAMILY_MEMBERS.find((m) => m.id === selectedId) ?? SAMPLE_FAMILY_MEMBERS[1];

  return (
    <section
      aria-labelledby="artwork-heading"
      className="border-t border-border bg-card/55 py-[var(--section-space)]"
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[38rem]">
            <p className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-accent">
              {copy.artwork.eyebrow}
            </p>
            <h2
              id="artwork-heading"
              className="mt-3 text-[length:var(--text-h1)] font-medium leading-[1.06] text-foreground"
            >
              {copy.artwork.title}
            </h2>
            <p className="mt-3 text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
              {copy.artwork.description}
            </p>
          </div>

          {/* Accessible view switcher: illustrated tree vs still list */}
          <div
            role="tablist"
            aria-label={copy.artwork.viewModeAriaLabel}
            className="inline-flex w-full rounded-full border border-border bg-background p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "tree"}
              onClick={() => setViewMode("tree")}
              className={`inline-flex min-h-[2.4rem] flex-1 items-center justify-center gap-2 rounded-full px-4 font-mono text-[0.8rem] font-medium transition-colors sm:flex-initial ${
                viewMode === "tree"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TreePine size={14} aria-hidden="true" />
              <span>{copy.artwork.tabTree}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "list"}
              onClick={() => setViewMode("list")}
              className={`inline-flex min-h-[2.4rem] flex-1 items-center justify-center gap-2 rounded-full px-4 font-mono text-[0.8rem] font-medium transition-colors sm:flex-initial ${
                viewMode === "list"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List size={14} aria-hidden="true" />
              <span>{copy.artwork.tabList}</span>
            </button>
          </div>
        </div>

        {/* Main showcase grid: interactive tree + approved story | framed print preview */}
        <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:items-start">
          {/* Interactive sample tree or still accessible list */}
          <div className="min-w-0">
            {viewMode === "tree" ? (
              <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-background p-2 sm:p-3">
                <UmbrellaThornArtwork
                  familyTitle={copy.artwork.frameLabel}
                  sampleLabel={copy.artwork.sampleSubtitle}
                  interactive={true}
                  selectedId={selectedMember.id}
                  onSelectMember={(member) => setSelectedId(member.id)}
                  showQrCorner={true}
                  className="rounded-[0.55rem]"
                />
                {/* Quick mobile-friendly name buttons below artwork for easy thumb taps */}
                <div className="mt-3 flex flex-wrap gap-1.5 px-1 pb-1">
                  {SAMPLE_FAMILY_MEMBERS.map((member) => {
                    const active = member.id === selectedMember.id;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => setSelectedId(member.id)}
                        aria-pressed={active}
                        className={`min-h-[2.25rem] rounded-full border px-3 font-mono text-[0.76rem] transition-colors ${
                          active
                            ? "border-foreground bg-foreground font-medium text-background"
                            : "border-border bg-card text-foreground hover:border-accent"
                        }`}
                      >
                        {member.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="rounded-[var(--radius-card)] border border-border bg-background p-4 sm:p-6">
                <p className="font-mono text-[0.76rem] text-muted-foreground">
                  {copy.artwork.demoNote}
                </p>
                <ul className="mt-4 divide-y divide-border">
                  {SAMPLE_FAMILY_MEMBERS.map((member) => {
                    const active = member.id === selectedMember.id;
                    return (
                      <li key={member.id} className="py-3.5 first:pt-1 last:pb-1">
                        <button
                          type="button"
                          onClick={() => setSelectedId(member.id)}
                          aria-expanded={active}
                          className={`flex w-full items-center gap-4 rounded-xl p-2 text-left transition-colors ${
                            active ? "bg-card" : "hover:bg-card/60"
                          }`}
                        >
                          <div className="size-12 shrink-0 overflow-hidden rounded-full border border-accent/60 bg-card">
                            <Media
                              src={member.imageSrc}
                              alt={member.imageAlt}
                              loading="lazy"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-serif text-[1.25rem] font-medium leading-tight text-foreground">
                              {member.name}
                            </p>
                            <p className="mt-0.5 font-mono text-[0.76rem] text-muted-foreground">
                              {member.relationship} · {member.generation} · {member.years}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-[0.74rem] font-medium text-accent">
                            {active ? copy.artwork.selectedLabel : copy.artwork.readLabel}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Approved story card — NO fake play button because no recording is supplied */}
            <AnimatePresence mode="wait">
              <motion.article
                key={selectedMember.id}
                aria-live="polite"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 rounded-[var(--radius-card)] border border-border bg-background p-5 sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="size-16 shrink-0 overflow-hidden rounded-full border-2 border-accent/70 bg-card sm:size-[4.5rem]">
                    <Media
                      src={selectedMember.imageSrc}
                      alt={selectedMember.imageAlt}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-[1.55rem] font-medium leading-tight text-foreground">
                          {selectedMember.name}
                        </h3>
                        <p className="mt-0.5 font-mono text-[0.78rem] text-muted-foreground">
                          {selectedMember.relationship} · {selectedMember.years}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 font-mono text-[0.72rem] font-medium text-foreground">
                        <BookOpen size={13} className="text-accent" aria-hidden="true" />
                        {copy.artwork.noAudioBadge}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-[0.76rem] font-medium text-accent">
                      {copy.artwork.promptLabel}: {selectedMember.storyPrompt}
                    </p>
                    <blockquote className="mt-1.5 font-serif text-[1.28rem] italic leading-[1.45] text-foreground">
                      {selectedMember.storyText}
                    </blockquote>

                    <p className="mt-4 border-t border-border pt-3 font-mono text-[0.75rem] leading-[1.55] text-muted-foreground">
                      {copy.artwork.audioHint}
                    </p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Right column: Framed print preview & private QR explanation */}
          <aside className="rounded-[var(--radius-card)] border border-border bg-background p-5 sm:p-6 lg:sticky lg:top-24">
            <p className="font-mono text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-accent">
              {copy.artwork.printTitle}
            </p>

            <div className="mt-4 rounded-[0.55rem] bg-[#ebe4d6] p-4 sm:p-5">
              <div className="walnut-frame rounded-[3px] border-[8px] border-[#5f432b] bg-[#3f2c1c] p-[3px]">
                <UmbrellaThornArtwork
                  familyTitle={copy.artwork.frameLabel}
                  sampleLabel={copy.artwork.sampleSubtitle}
                  showQrCorner={true}
                  compact={true}
                />
              </div>
              <p className="mt-3 text-center font-mono text-[0.72rem] text-muted-foreground">
                {copy.artwork.printMockupCaption}
              </p>
            </div>

            <p className="mt-5 text-[0.94rem] leading-[1.6] text-muted-foreground">
              {copy.artwork.printBody}
            </p>

            <div className="mt-5 rounded-[var(--radius)] border border-border bg-card p-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-deep text-[#d5b16c]">
                  <QrCode size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-[1.2rem] font-medium leading-tight text-foreground">
                    {copy.artwork.qrTitle}
                  </h3>
                  <p className="mt-1.5 text-[0.86rem] leading-[1.55] text-muted-foreground">
                    {copy.artwork.qrBody}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[0.72rem] font-medium text-foreground">
                    <Lock size={12} className="text-accent" aria-hidden="true" />
                    {copy.artwork.qrSecurityLabel}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 font-mono text-[0.74rem] text-muted-foreground">
              {copy.artwork.printNote}
            </p>

            <a
              href="#studio"
              className="mt-5 inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-full border border-foreground/75 px-5 font-mono text-[0.82rem] font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              <span>{copy.artwork.printCta}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
