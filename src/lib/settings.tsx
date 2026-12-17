import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ur";
export type Theme = "light" | "dark";

const dict = {
  en: {
    appName: "Pak Utility Hub",
    tagline: "Fast, free tools that work right in your browser",
    home: "Home",
    myFiles: "My Files",
    settings: "Settings",
    imageToPdf: "Image to PDF",
    pdfTools: "PDF Tools",
    photoResize: "Photo Resize",
    cvMaker: "CV Maker",
    qrScanner: "QR Scanner",
    imageToPdfDesc: "Turn photos into a single PDF",
    pdfToolsDesc: "Merge, split, compress, convert",
    photoResizeDesc: "Resize & compress any photo",
    cvMakerDesc: "Build a professional CV",
    qrScannerDesc: "Scan or upload a QR code",
    noFiles: "No files yet",
    noFilesDesc: "Files you create will appear here.",
    open: "Open",
    download: "Download",
    delete: "Delete",
    share: "Share",
    darkMode: "Dark mode",
    language: "Language",
    about: "About App",
    privacy: "Privacy Policy",
    back: "Back",
  },
  ur: {
    appName: "پاک یوٹیلیٹی ہب",
    tagline: "تیز اور مفت ٹولز، براہِ راست آپ کے براؤزر میں",
    home: "ہوم",
    myFiles: "میری فائلیں",
    settings: "سیٹنگز",
    imageToPdf: "تصویر سے پی ڈی ایف",
    pdfTools: "پی ڈی ایف ٹولز",
    photoResize: "تصویر ری سائز",
    cvMaker: "سی وی میکر",
    qrScanner: "کیو آر اسکینر",
    imageToPdfDesc: "تصاویر کو ایک پی ڈی ایف میں بدلیں",
    pdfToolsDesc: "ملائیں، تقسیم کریں، کمپریس کریں",
    photoResizeDesc: "کسی بھی تصویر کا سائز تبدیل کریں",
    cvMakerDesc: "پروفیشنل سی وی بنائیں",
    qrScannerDesc: "کیو آر کوڈ اسکین یا اپ لوڈ کریں",
    noFiles: "ابھی کوئی فائل نہیں",
    noFilesDesc: "آپ کی بنائی گئی فائلیں یہاں نظر آئیں گی۔",
    open: "کھولیں",
    download: "ڈاؤن لوڈ",
    delete: "حذف کریں",
    share: "شیئر",
    darkMode: "ڈارک موڈ",
    language: "زبان",
    about: "ایپ کے بارے میں",
    privacy: "پرائیویسی پالیسی",
    back: "واپس",
  },
} as const;

export type TKey = keyof (typeof dict)["en"];

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  t: (k: TKey) => string;
};

const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    const savedLang = localStorage.getItem("put:lang");
    const savedTheme = localStorage.getItem("put:theme");
    if (savedLang === "en" || savedLang === "ur") setLangState(savedLang);
    if (savedTheme === "light" || savedTheme === "dark") {
      setThemeState(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("put:lang", l);
  };
  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem("put:theme", t);
  };

  const t = (k: TKey) => dict[lang][k] ?? dict.en[k];

  return (
    <SettingsContext.Provider value={{ lang, setLang, theme, setTheme, t }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): Ctx {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}
