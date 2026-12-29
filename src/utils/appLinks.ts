export type BillingCycle = "monthly" | "annual";
export type StudioService = "portrait" | "lineage" | "praises" | "song";

export type EnquiryTopic =
  | "general"
  | "roots"
  | "family-monthly"
  | "family-annual"
  | "portrait"
  | "lineage"
  | "praises"
  | "song";

const rawAppUrl = String(import.meta.env.VITE_REPLIT_APP_URL ?? "")
  .trim()
  .replace(/\/+$/, "");

export const REPLIT_APP_URL = /^https?:\/\//i.test(rawAppUrl) ? rawAppUrl : "";
export const isAppConfigured = REPLIT_APP_URL.length > 0;

function withLang(path: string, lang: string): string {
  const safeLang = /^[a-z]{2,3}$/i.test(lang) ? lang.toLowerCase() : "en";
  const sep = path.includes("?") ? "&" : "?";
  return `${path}${sep}lang=${encodeURIComponent(safeLang)}`;
}

export function buildAppHref(path: string, lang: string): string {
  const localized = withLang(path, lang);
  return isAppConfigured ? `${REPLIT_APP_URL}${localized}` : "#contact";
}

export function getRootsHref(lang: string): string {
  return buildAppHref("/signup?plan=roots", lang);
}

export function getFamilyHref(billing: BillingCycle, lang: string): string {
  return buildAppHref(`/signup?plan=family&billing=${billing}`, lang);
}

export function getLoginHref(lang: string): string {
  return buildAppHref("/login", lang);
}

export function getStudioRequestHref(service: StudioService, lang: string): string {
  return buildAppHref(`/studio/request?service=${service}`, lang);
}
