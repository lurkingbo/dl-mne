import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Lang = "me" | "en" | "ru";

type LangState = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const isValid = (v: any): v is Lang => v === "me" || v === "en" || v === "ru";

export const useLangStore = create<LangState>()(
  persist(
    (set) => ({
      lang: "ru",
      setLang: (lang) => set({ lang }),
    }),
    {
      name: "lang",
      onRehydrateStorage: () => (state) => {
        const v = state?.lang;
        if (!isValid(v)) {
          state!.lang = "ru";
        }
      },
    }
  )
);
