import { buildTranslationCore } from "linguine";

export const translations = buildTranslationCore({
  languages: ["en", "es"],
  fallbackLanguage: "en",
});
