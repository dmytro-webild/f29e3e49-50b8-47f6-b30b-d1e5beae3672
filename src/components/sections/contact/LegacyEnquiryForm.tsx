import { ArrowRight, ShieldCheck } from "lucide-react";
import { useSiteForm } from "@/components/kit/submitForm";
import { useSiteLanguage } from "@/i18n/siteLanguageContext";
import type { EnquiryTopic } from "@/utils/appLinks";

export default function LegacyEnquiryForm() {
  const { copy, lang, selectedTopic, setSelectedTopic } = useSiteLanguage();
  const form = useSiteForm();

  return (
    <section
      aria-labelledby="contact-heading"
      className="border-t border-border bg-background py-[var(--section-space)]"
    >
      <div className="mx-auto grid w-[var(--container)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-12">
        <div>
          <p className="font-mono text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-accent">
            {copy.contact.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-[length:var(--text-h1)] font-medium leading-[1.06] text-foreground"
          >
            {copy.contact.title}
          </h2>
          <p className="mt-4 max-w-[26rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
            {copy.contact.subtitle}
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-[var(--radius)] border border-border bg-card p-4">
            <ShieldCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
            <p className="font-mono text-[0.8rem] leading-[1.55] text-muted-foreground">
              {copy.contact.notice}
            </p>
          </div>
        </div>

        <form
          onSubmit={form.onSubmit}
          className="rounded-[var(--radius-card)] border border-border bg-card p-6 sm:p-8"
        >
          {form.honeypot}
          <input type="hidden" name="language" value={lang} />

          <div className="flex flex-col gap-5">
            <label className="flex flex-col gap-2 font-mono text-[0.82rem] font-medium text-foreground">
              {copy.contact.topicLabel}
              <select
                name="topic"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value as EnquiryTopic)}
                className="h-11 w-full rounded-lg border border-input bg-background px-3 font-sans text-[0.94rem] text-foreground focus:border-foreground focus:outline-none"
              >
                {copy.contact.topics.map((topic) => (
                  <option key={topic.value} value={topic.value}>
                    {topic.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 font-mono text-[0.82rem] font-medium text-foreground">
                {copy.contact.nameLabel}
                <input
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Thandi Maseko"
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 font-sans text-[0.94rem] text-foreground placeholder:text-muted-foreground/70 focus:border-foreground focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2 font-mono text-[0.82rem] font-medium text-foreground">
                {copy.contact.emailLabel}
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder=""
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 font-sans text-[0.94rem] text-foreground placeholder:text-muted-foreground/70 focus:border-foreground focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2 font-mono text-[0.82rem] font-medium text-foreground">
              {copy.contact.surnameLabel}
              <input
                type="text"
                name="family_surname"
                placeholder={copy.contact.surnamePlaceholder}
                className="h-11 w-full rounded-lg border border-input bg-background px-3 font-sans text-[0.94rem] text-foreground placeholder:text-muted-foreground/70 focus:border-foreground focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2 font-mono text-[0.82rem] font-medium text-foreground">
              {copy.contact.messageLabel}
              <textarea
                name="message"
                rows={4}
                required
                placeholder={copy.contact.messagePlaceholder}
                className="min-h-28 w-full resize-y rounded-lg border border-input bg-background px-3 py-2.5 font-sans text-[0.94rem] text-foreground placeholder:text-muted-foreground/70 focus:border-foreground focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={form.sent || form.sending}
              aria-live="polite"
              className="btn-primary w-full sm:w-auto sm:min-w-[13rem]"
            >
              <span>
                {form.sent
                  ? copy.contact.successText
                  : form.sending
                    ? copy.contact.sendingText
                    : form.failed
                      ? copy.contact.errorText
                      : copy.contact.submitText}
              </span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
