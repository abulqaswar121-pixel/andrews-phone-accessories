import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Check,
  ChevronDown,
  Download,
  Globe,
  HelpCircle,
  Home,
  MapPin,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DELIVERY_AREAS,
  GREETING,
  STORE_ADDRESS,
  STORE_PHONE_INTL,
  WHATSAPP_DISPLAY,
  WhatsAppIcon,
  formatPrice,
  whatsappLink,
} from "@/components/StorefrontUI";
import { LANGUAGES, useStorefront } from "@/lib/store";
import type { Product } from "@/data/products";

const NAV_LINKS = [
  { to: "/" as const, label: "Home", icon: Home },
  { to: "/products" as const, label: "Products", icon: ShoppingBag },
  { to: "/why-us" as const, label: "Why Us", icon: Sparkles },
  { to: "/visit" as const, label: "Visit Us", icon: MapPin },
  { to: "/faq" as const, label: "FAQs", icon: HelpCircle },
];

export function StorefrontLayout({ children }: { children: ReactNode }) {
  const {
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
    isInstalled,
    installModalOpen,
    setInstallModalOpen,
    triggerInstall,
  } = useStorefront();

  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const barRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const langWrapRef = useRef<HTMLDivElement>(null);

  // Scroll progress bar + elevated header
  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0;
      if (barRef.current) barRef.current.style.width = `${progress}%`;
      headerRef.current?.classList.toggle("is-scrolled", doc.scrollTop > 8);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  // Close language dropdown on outside click or Escape
  useEffect(() => {
    if (!langMenuOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (langWrapRef.current && !langWrapRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLangMenuOpen(false);
    };
    window.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [langMenuOpen]);

  // Lock body scroll & close overlays on Escape
  useEffect(() => {
    if (!cartOpen && !menuOpen && !installModalOpen) return;
    const previousOverflow = document.body.style.overflow;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false);
        setMenuOpen(false);
        setInstallModalOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onEscape);
    };
  }, [cartOpen, menuOpen, installModalOpen, setCartOpen, setMenuOpen, setInstallModalOpen]);

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  const activeLang = LANGUAGES.find((l) => l.code === language) ?? {
    code: "en",
    short: "EN",
    label: "English",
  };

  return (
    <>
      <div className="scroll-progress" ref={barRef} aria-hidden="true" />

      <header className="site-header" ref={headerRef}>
        <div className="site-container header-inner">
          <div className="header-left">
            <button
              type="button"
              className="hamburger-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="site-nav-drawer"
            >
              <Menu aria-hidden="true" />
            </button>
            <Link className="brand-lockup" to="/" aria-label="Andrews Phone Accessories home">
              <img src="/logo.png" alt="Andrews Phone Accessories logo" />
              <span className="brand-lockup__name">Andrews Phone Accessories</span>
            </Link>
          </div>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`desktop-nav__link${active ? " is-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <div className="lang-picker" ref={langWrapRef}>
              <button
                type="button"
                className="lang-button notranslate"
                onClick={() => setLangMenuOpen((open) => !open)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label={`Change language (${activeLang.label})`}
                title="Change language"
              >
                <Globe aria-hidden="true" />
                <span className="lang-button__code">{activeLang.short}</span>
                <ChevronDown aria-hidden="true" className="lang-button__chev" />
              </button>

              {langMenuOpen && (
                <div className="lang-menu notranslate" role="listbox" aria-label="Select language">
                  <p className="lang-menu__heading">Language</p>
                  {LANGUAGES.map((lang) => {
                    const selected = lang.code === language;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className={`lang-option${selected ? " is-selected" : ""}`}
                        onClick={() => {
                          selectLanguage(lang.code);
                          setLangMenuOpen(false);
                        }}
                      >
                        <span className="lang-option__code">{lang.short}</span>
                        <span className="lang-option__label">{lang.label}</span>
                        {selected && <Check aria-hidden="true" className="lang-option__check" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              className="btn-install"
              onClick={triggerInstall}
              aria-label={isInstalled ? "App installed" : "Download as App"}
              title={isInstalled ? "App installed" : "Download as App"}
            >
              {isInstalled ? <Check aria-hidden="true" /> : <Download aria-hidden="true" />}
              <span className="btn-install__label">{isInstalled ? "App Ready" : "Get App"}</span>
            </button>

            <button
              type="button"
              className="cart-button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open your order, ${cartCount} ${cartCount === 1 ? "item" : "items"} selected`}
            >
              <ShoppingBag aria-hidden="true" />
              {cartCount > 0 && (
                <span className="cart-button__count" aria-hidden="true">
                  {cartCount}
                </span>
              )}
            </button>

            <Button asChild className="btn btn-whatsapp header-order">
              <a
                href={whatsappLink(GREETING)}
                target="_blank"
                rel="noreferrer"
                aria-label="Order on WhatsApp"
              >
                <WhatsAppIcon />
                <span className="header-order__label">Order on WhatsApp</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        <div className="site-container footer__inner">
          <div className="footer__brand">
            <Link className="brand-lockup" to="/">
              <img src="/logo.png" alt="" />
              <span className="brand-lockup__name">Andrews Phone Accessories</span>
            </Link>
            <p>Your neighbourhood phone accessories shop in Eldoret.</p>
            <button
              type="button"
              className="btn btn-gold-outline footer__app-btn"
              onClick={triggerInstall}
            >
              <Download aria-hidden="true" />
              {isInstalled ? "App Installed" : "Download as App"}
            </button>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/why-us">Why shop with us</Link>
            <Link to="/visit">Visit Shop No. 48</Link>
            <Link to="/faq">FAQs</Link>
          </nav>
          <div className="footer__contact">
            <h3>Contact</h3>
            <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> {WHATSAPP_DISPLAY}
            </a>
            <a href={`tel:${STORE_PHONE_INTL}`}>Call: {WHATSAPP_DISPLAY}</a>
            <span>{STORE_ADDRESS}</span>
            <span>Mon – Sat 8:00 AM – 8:00 PM · Sun 10:00 AM – 6:00 PM</span>
          </div>
          <p className="footer__credit">Website by Najeeb Digital Hub</p>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappLink(GREETING)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Andrews Phone Accessories on WhatsApp"
        title="Chat on WhatsApp"
      >
        <span className="whatsapp-float__label" aria-hidden="true">
          Chat with us
        </span>
        <WhatsAppIcon />
      </a>

      {/* Hamburger Slide-Out Navigation Drawer */}
      {menuOpen && (
        <div
          className="nav-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setMenuOpen(false);
          }}
        >
          <aside
            id="site-nav-drawer"
            className="nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <header className="nav-drawer__head">
              <Link className="brand-lockup" to="/" onClick={() => setMenuOpen(false)}>
                <img src="/logo.png" alt="" />
                <span className="brand-lockup__name">Andrews Shop</span>
              </Link>
              <button
                type="button"
                className="icon-button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X aria-hidden="true" />
              </button>
            </header>

            <div className="nav-drawer__body">
              <p className="nav-drawer__label">Pages</p>
              <nav className="nav-drawer__links" aria-label="Drawer navigation">
                {NAV_LINKS.map((item) => {
                  const active = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`nav-drawer__link${active ? " is-active" : ""}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      <item.icon aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="nav-drawer__section">
                <p className="nav-drawer__label">Language</p>
                <div className="drawer-lang-grid notranslate">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      className={`drawer-lang-pill${language === lang.code ? " is-selected" : ""}`}
                      onClick={() => selectLanguage(lang.code)}
                    >
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="nav-drawer__section nav-drawer__cta">
                <button
                  type="button"
                  className="btn btn-gold-outline nav-drawer__btn"
                  onClick={() => {
                    setMenuOpen(false);
                    triggerInstall();
                  }}
                >
                  <Download aria-hidden="true" />
                  {isInstalled ? "App Installed" : "Download as App"}
                </button>
                <Button asChild className="btn btn-whatsapp nav-drawer__btn">
                  <a href={whatsappLink(GREETING)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon /> Order on WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            <footer className="nav-drawer__foot">
              <Store aria-hidden="true" />
              <div>
                <strong>{STORE_ADDRESS}</strong>
                <span>{WHATSAPP_DISPLAY}</span>
              </div>
            </footer>
          </aside>
        </div>
      )}

      {/* Install as App Help Modal */}
      {installModalOpen && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setInstallModalOpen(false);
          }}
        >
          <div
            className="install-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-modal-title"
          >
            <header className="install-modal__head">
              <div className="install-modal__badge">
                <Smartphone aria-hidden="true" />
              </div>
              <div>
                <span className="eyebrow">Mobile &amp; Desktop App</span>
                <h2 id="install-modal-title">Download Andrews Shop App</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setInstallModalOpen(false)}
                aria-label="Close app download dialog"
              >
                <X aria-hidden="true" />
              </button>
            </header>
            <p className="install-modal__lead">
              Save <strong>Andrews Phone Accessories</strong> straight to your home screen for
              one-tap WhatsApp ordering — no app store needed.
            </p>
            <ul className="install-steps">
              <li>
                <strong>Android (Chrome):</strong> Tap the <strong>⋮</strong> menu in the top
                corner, then choose <strong>Install app</strong> or{" "}
                <strong>Add to Home screen</strong>.
              </li>
              <li>
                <strong>iPhone / iPad (Safari):</strong> Tap the <strong>Share</strong> icon at the
                bottom, then tap <strong>Add to Home Screen</strong>.
              </li>
              <li>
                <strong>Computer (Chrome / Edge):</strong> Click the <strong>Install</strong> icon
                inside the browser address bar.
              </li>
            </ul>
            <button
              type="button"
              className="btn btn-royal install-modal__done"
              onClick={() => setInstallModalOpen(false)}
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* Slide-out Order Cart */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCartOpen(false);
          }}
        >
          <aside
            className="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <header className="cart-panel__head">
              <div>
                <span className="eyebrow">Your selection</span>
                <h2 className="section-title section-title--gold" id="cart-title">
                  Your Order
                </h2>
              </div>
              <div className="cart-panel__head-actions">
                {cartItems.length > 0 && (
                  <button type="button" className="cart-clear" onClick={clearCart}>
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close order"
                >
                  <X aria-hidden="true" />
                </button>
              </div>
            </header>

            {cartItems.length > 0 ? (
              <div className="cart-panel__body">
                <ul className="cart-list">
                  {cartItems.map((product) => (
                    <CartRow
                      key={product.id}
                      product={product}
                      quantity={quantities[product.id] ?? 0}
                      onChange={(change) => changeQuantity(product.id, change)}
                    />
                  ))}
                </ul>
                <div className="cart-total">
                  <span>Total</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
                <label className="cart-field">
                  <span>Customer name</span>
                  <input
                    type="text"
                    value={customer.name}
                    onChange={(event) =>
                      setCustomer((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="e.g. Andrew Kiptoo"
                    autoComplete="name"
                  />
                </label>
                <label className="cart-field">
                  <span>Delivery area in Eldoret</span>
                  <input
                    type="text"
                    list="eldoret-areas"
                    value={customer.area}
                    onChange={(event) =>
                      setCustomer((current) => ({
                        ...current,
                        area: event.target.value,
                      }))
                    }
                    placeholder="e.g. Pipe Line, Soy, Ushurwa"
                  />
                  <datalist id="eldoret-areas">
                    {DELIVERY_AREAS.map((area) => (
                      <option key={area} value={area} />
                    ))}
                  </datalist>
                </label>
                <Button asChild className="btn btn-whatsapp cart-send">
                  <a href={whatsappLink(orderMessage)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon /> Send Order on WhatsApp
                  </a>
                </Button>
                <p className="cart-note">
                  WhatsApp opens with your order pre-filled — just press send.
                </p>
              </div>
            ) : (
              <div className="cart-panel__body cart-empty">
                <p>Your order is empty.</p>
                <p className="cart-empty__hint">
                  Add covers, chargers, audio gear and more — then send it all in one WhatsApp
                  message.
                </p>
                <Button asChild className="btn btn-royal">
                  <Link to="/products" onClick={() => setCartOpen(false)}>
                    Browse products
                  </Link>
                </Button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}

function CartRow({
  product,
  quantity,
  onChange,
}: {
  product: Product;
  quantity: number;
  onChange: (change: number) => void;
}) {
  return (
    <li className="cart-item">
      <img className="cart-item__thumb" src={product.thumb} alt="" />
      <div className="cart-item__info">
        <p className="cart-item__name">{product.name}</p>
        <p className="cart-item__unit">{formatPrice(product.price)} each</p>
        <div className="qty-control qty-control--sm">
          <button
            type="button"
            aria-label={`Remove one ${product.name}`}
            onClick={() => onChange(-1)}
          >
            <Minus aria-hidden="true" />
          </button>
          <span className="qty-control__value" aria-live="polite">
            {quantity}
          </span>
          <button type="button" aria-label={`Add one ${product.name}`} onClick={() => onChange(1)}>
            <Plus aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="cart-item__total">{formatPrice(product.price * quantity)}</p>
    </li>
  );
}
