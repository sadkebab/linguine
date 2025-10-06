import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { translations } from "../lib/translations";

import { cookies } from "next/headers";
import { sharedTranslations } from "../lib/translations/shared";
import TranslationProvider from "../providers/translation";

const geistSans = localFont({
  src: "../fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

async function getCurrentLanguage() {
  const cookieValue = (await cookies()).get("site-language")?.value;
  return translations.validateLanguageSelection(cookieValue);
}

export async function generateMetadata(): Promise<Metadata> {
  const language = await getCurrentLanguage();
  const t = translations.buildTranslationFn(language);
  return {
    title: t(sharedTranslations.title),
    description: t(sharedTranslations.description),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const language = await getCurrentLanguage();
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <TranslationProvider defaultLanguage={language}>
          {children}
        </TranslationProvider>
      </body>
    </html>
  );
}
