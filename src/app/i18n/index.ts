import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en";
import ar from "./locales/ar";

export const SUPPORTED_LANGUAGES = ["en", "ar"] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

function normalizeSupportedLanguage(value: string | null | undefined): SupportedLanguage | null {
  if (!value) return null;
  const lower = value.toLowerCase();
  if (lower === "en" || lower.startsWith("en-")) return "en";
  if (lower === "ar" || lower.startsWith("ar-")) return "ar";
  return null;
}

const BASE_PATH = (import.meta.env.BASE_URL as string | undefined) || "/";
const ARABIC_PATH = `${BASE_PATH}ar/`;

function isArabicPath(pathname: string): boolean {
  return pathname === ARABIC_PATH || pathname === ARABIC_PATH.slice(0, -1) || pathname === `${ARABIC_PATH}index.html`;
}

function isEnglishHomePath(pathname: string): boolean {
  return pathname === BASE_PATH || pathname === `${BASE_PATH}index.html`;
}

function getLanguageFromUrl(): SupportedLanguage | null {
  if (typeof window === "undefined") return null;
  try {
    const url = new URL(window.location.href);
    // ?lang= still wins so old links keep working; /ar/ is the indexable Arabic URL.
    const fromQuery = normalizeSupportedLanguage(url.searchParams.get("lang"));
    if (fromQuery) return fromQuery;
    // The URL decides the language: the home page is always English and /ar/ always Arabic,
    // so a saved choice or the browser language never moves a visitor (or Google) to another URL.
    if (isArabicPath(url.pathname)) return "ar";
    if (isEnglishHomePath(url.pathname)) return "en";
    return null;
  } catch {
    return null;
  }
}

function setLanguageInUrl(lang: SupportedLanguage) {
  if (typeof window === "undefined") return;
  try {
    // Each language has its own URL: English at the base path, Arabic at /ar/.
    const url = new URL(window.location.href);
    url.searchParams.delete("lang");
    if (url.pathname === BASE_PATH || isArabicPath(url.pathname)) {
      url.pathname = lang === "ar" ? ARABIC_PATH : BASE_PATH;
    }
    window.history.replaceState({}, "", url.toString());
  } catch {
    // ignore
  }
}

function getInitialLanguage(): SupportedLanguage {
  const fromUrl = getLanguageFromUrl();
  if (fromUrl) return fromUrl;

  try {
    const saved = localStorage.getItem("lang");
    const normalizedSaved = normalizeSupportedLanguage(saved);
    if (normalizedSaved) return normalizedSaved;
  } catch {
    // ignore
  }

  const browser = (navigator.language || "en").toLowerCase();
  if (browser.startsWith("ar")) return "ar";
  return "en";
}

export function applyDocumentDirection(lang: string) {
  const isArabic = lang.startsWith("ar");
  document.documentElement.lang = isArabic ? "ar" : "en";
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
}

const initialLang = getInitialLanguage();

// Both languages ship in the main bundle. As separate files, one failed request at start-up took the
// whole page down with it.
export const i18nReady = i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ar: { translation: ar } },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnNull: false,
  pluralSeparator: '_',
});

if (typeof document !== "undefined") {
  applyDocumentDirection(initialLang);
}

i18n.on("languageChanged", (lng) => {
  try {
    localStorage.setItem("lang", lng);
  } catch {
    // ignore
  }
  const normalized = normalizeSupportedLanguage(lng) ?? "en";
  setLanguageInUrl(normalized);
  applyDocumentDirection(lng);
});

export default i18n;
