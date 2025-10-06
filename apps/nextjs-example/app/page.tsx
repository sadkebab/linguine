"use client";

import { useState } from "react";
import { translations, useTranslations } from "../lib/translations/react";
import { sharedTranslations } from "../lib/translations/shared";

const localLabels = translations.define({
  button: {
    en: "Click me",
    es: "Haz clic aquí",
  },
  randomValue: {
    en: "Random value: {value}",
    es: "Valor aleatorio: {value}",
  },
});

export default function Home() {
  const { t, setLanguage, availableLanguages, currentLanguage } =
    useTranslations();
  const [randomValue, setRandomValue] = useState(Math.random());

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1>{t(sharedTranslations.title)}</h1>
      <p>{t(sharedTranslations.description)}</p>
      <button onClick={() => setRandomValue(Math.random())}>
        {t(localLabels.button)}
      </button>
      <p>{t(localLabels.randomValue, { value: randomValue })}</p>
      <select
        onChange={(e) =>
          setLanguage(e.target.value as (typeof availableLanguages)[number])
        }
        value={currentLanguage}
      >
        {availableLanguages.map((language) => (
          <option key={language} value={language}>
            {language}
          </option>
        ))}
      </select>
    </div>
  );
}
