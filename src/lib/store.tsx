import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import {
  buildOrderMessage,
  getOrderTotal,
  products,
  type OrderQuantities,
  type Product,
  type ProductId,
} from "@/data/products";

export interface LanguageOption {
  code: string;
  short: string;
  label: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", short: "EN", label: "English" },
  { code: "sw", short: "SW", label: "Kiswahili" },
  { code: "fr", short: "FR", label: "Français" },
  { code: "ar", short: "AR", label: "العربية" },
  { code: "es", short: "ES", label: "Español" },
  { code: "de", short: "DE", label: "Deutsch" },
  { code: "hi", short: "HI", label: "हिन्दी" },
  { code: "zh-CN", short: "ZH", label: "中文" },
];

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          elementId: string,
        ) => unknown;
      };
    };
  }
}

interface CustomerInfo {
  name: string;
  area: string;
}

interface StorefrontContextValue {
  quantities: OrderQuantities;
  changeQuantity: (id: ProductId, change: number) => void;
  clearCart: () => void;
  cartItems: Product[];
  cartCount: number;
  total: number;
  orderMessage: string;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  customer: CustomerInfo;
  setCustomer: React.Dispatch<React.SetStateAction<CustomerInfo>>;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  language: string;
  selectLanguage: (code: string) => void;
  installReady: boolean;
  isInstalled: boolean;
  installModalOpen: boolean;
  setInstallModalOpen: (open: boolean) => void;
  triggerInstall: () => void;
}

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

const LANG_STORAGE_KEY = "andrews_language";

function setGoogTransCookie(langCode: string) {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  if (!langCode || langCode === "en") {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${host}`;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${host}`;
    return;
  }
  const value = `/en/${langCode}`;
  document.cookie = `googtrans=${value}; path=/`;
  if (host.includes(".")) {
    document.cookie = `googtrans=${value}; path=/; domain=.${host}`;
  }
}

function readSavedLanguage(): string {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && LANGUAGES.some((l) => l.code === saved)) return saved;
  } catch {
    // Ignore storage restriction
  }
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  const code = match?.[1];
  if (code && LANGUAGES.some((l) => l.code === code)) return code;
  return "en";
}

function dispatchGoogleTranslate(langCode: string): boolean {
  const select = document.querySelector<HTMLSelectElement>(
    "#google_translate_element select.goog-te-combo",
  );
  if (!select) return false;
  const target = langCode === "en" ? "en" : langCode;
  if (select.value !== target) {
    select.value = target;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  } else {
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
  return true;
}

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<OrderQuantities>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [customer, setCustomer] = useState<CustomerInfo>({ name: "", area: "" });
  const [language, setLanguage] = useState<string>("en");
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [installModalOpen, setInstallModalOpen] = useState(false);

  // Sync saved language & load Google Translate script hidden in the background
  useEffect(() => {
    const initial = readSavedLanguage();
    setLanguage(initial);
    setGoogTransCookie(initial);

    const included = LANGUAGES.map((l) => l.code).join(",");
    window.googleTranslateElementInit = () => {
      const ctor = window.google?.translate?.TranslateElement;
      const mount = document.getElementById("google_translate_element");
      if (!ctor || !mount || mount.childElementCount > 0) return;
      new ctor(
        {
          pageLanguage: "en",
          includedLanguages: included,
          autoDisplay: false,
        },
        "google_translate_element",
      );
      if (initial !== "en") {
        window.setTimeout(() => dispatchGoogleTranslate(initial), 250);
      }
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.onerror = () => {
        // Offline or blocked network: fail silently without affecting storefront
      };
      document.body.appendChild(script);
    }
  }, []);

  // Register Service Worker & listen for PWA install events
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as { standalone?: boolean }).standalone === true;
    if (standalone) setIsInstalled(true);

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setInstallModalOpen(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const selectLanguage = useCallback((code: string) => {
    setLanguage(code);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, code);
    } catch {
      // Ignore storage error
    }
    setGoogTransCookie(code);

    if (code === "en") {
      // Reset back to original English cleanly if Google Translate translated the DOM
      const frame = document.querySelector<HTMLIFrameElement>("iframe.goog-te-banner-frame");
      const restoreBtn = frame?.contentDocument?.querySelector<HTMLElement>(
        "button[id$='restore'], a[id$='restore']",
      );
      if (restoreBtn) {
        restoreBtn.click();
        return;
      }
      if (
        !dispatchGoogleTranslate("en") &&
        document.documentElement.classList.contains("translated-ltr")
      ) {
        window.location.reload();
      } else if (document.documentElement.classList.contains("translated-ltr")) {
        window.location.reload();
      }
      return;
    }

    // Trigger Google Translate immediately or retry briefly while script finishes initializing
    if (!dispatchGoogleTranslate(code)) {
      let tries = 0;
      const timer = window.setInterval(() => {
        tries += 1;
        if (dispatchGoogleTranslate(code) || tries >= 12) {
          window.clearInterval(timer);
        }
      }, 250);
    }
  }, []);

  const triggerInstall = useCallback(async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setIsInstalled(true);
        }
        setDeferredPrompt(null);
        return;
      } catch {
        // Fall through to help modal
      }
    }
    setInstallModalOpen(true);
  }, [deferredPrompt]);

  const changeQuantity = useCallback((id: ProductId, change: number) => {
    setQuantities((current) => {
      const next = { ...current };
      const quantity = (current[id] ?? 0) + change;
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }, []);

  const clearCart = useCallback(() => setQuantities({}), []);

  const cartItems = products.filter((product) => (quantities[product.id] ?? 0) > 0);
  const cartCount = cartItems.reduce((sum, product) => sum + (quantities[product.id] ?? 0), 0);
  const total = getOrderTotal(quantities);
  const orderMessage = buildOrderMessage(quantities, customer);

  return (
    <StorefrontContext.Provider
      value={{
        quantities,
        changeQuantity,
        clearCart,
        cartItems,
        cartCount,
        total,
        orderMessage,
        cartOpen,
        setCartOpen,
        customer,
        setCustomer,
        menuOpen,
        setMenuOpen,
        language,
        selectLanguage,
        installReady: deferredPrompt !== null,
        isInstalled,
        installModalOpen,
        setInstallModalOpen,
        triggerInstall,
      }}
    >
      {children}
      <div id="google_translate_element" className="gt-hidden" aria-hidden="true" />
    </StorefrontContext.Provider>
  );
}

export function useStorefront() {
  const ctx = useContext(StorefrontContext);
  if (!ctx) throw new Error("useStorefront must be used inside StorefrontProvider");
  return ctx;
}
