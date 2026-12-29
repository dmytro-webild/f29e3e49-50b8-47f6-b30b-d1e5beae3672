import { createContext, useContext } from "react";
import type { CopyBundle, LangCode } from "@/i18n/translations";
import type { EnquiryTopic } from "@/utils/appLinks";

export type SiteContextValue = {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  copy: CopyBundle;
  openLanguagePicker: () => void;
  selectedTopic: EnquiryTopic;
  setSelectedTopic: (topic: EnquiryTopic) => void;
};

export const SiteContext = createContext<SiteContextValue | null>(null);

export function useSiteLanguage(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSiteLanguage must be used within LanguageProvider");
  }
  return ctx;
}
