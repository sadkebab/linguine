"use client";

import { useCallback } from "react";
import { translations, Provider } from "../lib/translations/react";
import { useRouter } from "next/navigation";

export default function TranslationProvider({
  children,
  defaultLanguage,
}: {
  children: React.ReactNode;
  defaultLanguage: (typeof translations.availableLanguages)[number];
}) {
  const router = useRouter();
  const getStoredLanguage = useCallback(() => {
    const cookieValue =
      typeof window !== "undefined"
        ? document.cookie
            .split("; ")
            .find((row) => row.startsWith("site-language="))
            ?.split("=")[1]
        : undefined;
    return translations.validateLanguageSelection(cookieValue);
  }, []);
  const storeLanguageSelection = useCallback(
    (language: (typeof translations.availableLanguages)[number]) => {
      document.cookie = `site-language=${language}; path=/`;
      router.refresh();
    },
    [router]
  );
  return (
    <Provider
      defaultLanguage={defaultLanguage}
      getStoredLanguage={getStoredLanguage}
      storeLanguageSelection={storeLanguageSelection}
    >
      {children}
    </Provider>
  );
}
