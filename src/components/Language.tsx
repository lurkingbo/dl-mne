import React from "react";
import { Select } from "antd";
import { useLangStore } from "../stores/langStore";
import type { Lang } from "../stores/langStore";

export const LanguageSelector: React.FC = () => {
  const lang = useLangStore((s) => s.lang);
  const setLang = useLangStore((s) => s.setLang);

  return (
    <Select
      value={lang}
      onChange={(value) => {
        setLang(value as Lang);
        window.location.reload();
      }}
      style={{ width: 180 }}
      options={[
        { value: "me", label: "Crnogorski" },
        { value: "en", label: "English" },
        { value: "ru", label: "Русский" },
      ]}
    />
  );
};
