export type TranslationDefinitions<T extends readonly string[]> = Record<
  string,
  Record<T[number], string>
>;

type Optional<T> = T | null | undefined;

type TranslationCoreOptions<T extends readonly string[]> = {
  languages: T;
  suppressErrors?: boolean;
  missingTranslationFallback?: string;
  fallbackLanguage?: T[number];
};

export type TranslationCore<T extends readonly string[]> = {
  define: <D extends TranslationDefinitions<T>>(translations: D) => D;
  buildTranslationFn: (
    currentLanguage: T[number]
  ) => (
    translations: Record<T[number], string>,
    params?: Record<string, string | number>
  ) => string;
  availableLanguages: T;
  validateLanguageSelection: (language: Optional<string>) => T[number];
};

function formatString(
  template: string,
  params?: Record<string, string | number>
): string {
  console.log(template, params);
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    Object.prototype.hasOwnProperty.call(params, key)
      ? String(params[key])
      : `{${key}}`
  );
}

export function buildTranslationCore<const T extends readonly string[]>(
  options: TranslationCoreOptions<T>
): TranslationCore<T> {
  return {
    define: <D extends TranslationDefinitions<T>>(translations: D) => {
      if (!options.suppressErrors) {
        return translations;
      }
      const missingMap: Record<string, T[number][] | undefined> = {};
      for (const key in translations) {
        for (const lang of options.languages) {
          if (!(lang in (translations[key] ?? []))) {
            missingMap[lang] = [...(missingMap[lang] || []), key];
          }
        }
      }
      if (Object.keys(missingMap).length > 0) {
        throw new Error(
          `Missing translations: \n ${Object.keys(missingMap)
            .map((key) => `${key}: ${missingMap[key]?.join(", ")}`)
            .join("\n")}`
        );
      }

      return translations;
    },
    buildTranslationFn:
      (currentLanguage: T[number]) =>
      (
        translations: Record<T[number], string>,
        params?: Record<string, string | number>
      ) => {
        let raw: string | undefined;
        raw = translations[currentLanguage];
        if (!raw && options.fallbackLanguage) {
          raw = translations[options.fallbackLanguage];
        }
        if (!raw && options.missingTranslationFallback) {
          raw = options.missingTranslationFallback;
        }
        if (!raw && options.suppressErrors) {
          raw = "missing_translation";
        }
        if (!raw) {
          throw new Error(
            `Missing translation for language ${currentLanguage} in ${JSON.stringify(translations, null, 2)}`
          );
        }
        return formatString(raw, params);
      },
    availableLanguages: options.languages,
    validateLanguageSelection: (language: string | null | undefined) => {
      if (language && options.languages.includes(language as T[number])) {
        return language;
      }

      if (!options.fallbackLanguage) {
        throw new Error(`Invalid language ${language} without fallback`);
      }

      return options.fallbackLanguage;
    },
  };
}
