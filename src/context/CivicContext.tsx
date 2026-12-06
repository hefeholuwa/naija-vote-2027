"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { LanguageCode, LocalizedContent, VOTER_CONTENT } from "@/data/voterEducation";

interface CivicContextValue {
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  content: LocalizedContent;
}

const LANG_STORAGE_KEY = "naijavote_lang_v1";

const CivicContext = createContext<CivicContextValue | null>(null);

export function CivicProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as LanguageCode | null;
      if (saved && saved in VOTER_CONTENT) {
        setLangState(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setLang = (code: LanguageCode) => {
    setLangState(code);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, code);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <CivicContext.Provider
      value={{
        lang,
        setLang,
        content: VOTER_CONTENT[lang],
      }}
    >
      {children}
    </CivicContext.Provider>
  );
}

export function useCivic() {
  const ctx = useContext(CivicContext);
  if (!ctx) {
    throw new Error("useCivic must be used inside CivicProvider");
  }
  return ctx;
}
