import { reactAdapter } from "linguine-react";
import { translations } from ".";

const { Provider, useTranslations } = reactAdapter(translations);

export { Provider, useTranslations, translations };
