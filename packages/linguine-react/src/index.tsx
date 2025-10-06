"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import type { TranslationCore } from "linguine";

type ProviderProps<T extends readonly string[]> = {
  children: React.ReactNode;
  defaultLanguage: T[number];
  getStoredLanguage?: () => T[number];
  storeLanguageSelection?: (language: T[number]) => void;
};

type UseTranslationsResult<T extends readonly string[]> = {
  t: ReturnType<TranslationCore<T>["buildTranslationFn"]>;
  currentLanguage: T[number];
  availableLanguages: T;
  setLanguage: (language: T[number]) => void;
};

export function reactAdapter<const T extends readonly string[]>(
  core: TranslationCore<T>
) {
  const TranslatorContext = createContext<{
    currentLanguage: T[number];
    availableLanguages: T;
    setCurrentLanguage: (language: T[number]) => void;
  } | null>(null);

  const useTranslatorContext = () => {
    const ctx = useContext(TranslatorContext);
    if (!ctx) {
      throw new Error(
        "useTranslations must be used within a TranslatorProvider"
      );
    }
    return ctx;
  };

  function Provider({
    children,
    defaultLanguage,
    getStoredLanguage,
    storeLanguageSelection,
  }: ProviderProps<T>) {
    const [currentLanguage, __setCurrentLanguage] = useState<T[number]>(
      getStoredLanguage?.() ?? defaultLanguage
    );

    const setCurrentLanguage = useCallback(
      (language: T[number]) => {
        __setCurrentLanguage(language);
        storeLanguageSelection?.(language);
      },
      [storeLanguageSelection]
    );

    return (
      <TranslatorContext.Provider
        value={{
          currentLanguage,
          availableLanguages: core.availableLanguages,
          setCurrentLanguage,
        }}
      >
        {children}
      </TranslatorContext.Provider>
    );
  }

  function useTranslations(): UseTranslationsResult<T> {
    const { currentLanguage, availableLanguages, setCurrentLanguage } =
      useTranslatorContext();

    const t = core.buildTranslationFn(currentLanguage);

    return {
      t,
      currentLanguage,
      availableLanguages,
      setLanguage: setCurrentLanguage,
    };
  }

  return {
    Provider,
    useTranslations,
  };
}
