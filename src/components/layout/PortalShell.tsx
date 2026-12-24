"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  MapPin,
  Search,
  Heart,
  ShoppingCart,
  Bell,
  Home,
  Package,
  Wrench,
  Activity,
  User,
  ChevronDown,
  WifiOff,
  CheckCircle2,
  Info,
  AlertTriangle,
  X,
  Scale,
} from "lucide-react";
import { LeadMartLogo } from "@/components/brand/LeadMartLogo";
import { LaunchSplash } from "@/components/motion/LaunchSplash";
import { usePortal } from "@/context/PortalContext";

const LocationModal = dynamic(
  () => import("@/components/modals/LocationModal").then((m) => m.LocationModal),
  { ssr: false }
);
const QuickAuthModal = dynamic(
  () => import("@/components/modals/QuickAuthModal").then((m) => m.QuickAuthModal),
  { ssr: false }
);
import { t } from "@/lib/i18n";
import { SOLUTION_CATEGORIES } from "@/lib/seed";
import { formatINR } from "@/lib/money";

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    products,
    user,
    isAuthenticated,
    locale,
    setLocale,
    location,
    locationModalOpen,
    setLocationModalOpen,
    authModalOpen,
    cart,
    wishlistIds,
    notifications,
    compareIds,
    clearCompare,
    isOfflineSimulated,
    setIsOfflineSimulated,
    toasts,
    dismissToast,
  } = usePortal();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchActiveIdx, setSearchActiveIdx] = useState(-1);
  const [cartPopping, setCartPopping] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let tId: ReturnType<typeof setTimeout> | null = null;
    const onCartAdded = () => {
      setCartPopping(true);
      if (tId) clearTimeout(tId);
      tId = setTimeout(() => setCartPopping(false), 360);
    };
    window.addEventListener("lm360:cart-added", onCartAdded);
    return () => {
      window.removeEventListener("lm360:cart-added", onCartAdded);
      if (tId) clearTimeout(tId);
    };
  }, []);

  const searchSuggestions = (() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return { products: [], categories: [] };
    return {
      products: products
        .filter((p) => `${p.name} ${p.brand} ${p.modelCode} ${p.shortSpecs.join(" ")}`.toLowerCase().includes(q))
        .slice(0, 4),
      categories: SOLUTION_CATEGORIES.filter((c) => `${c.name} ${c.shortDesc}`.toLowerCase().includes(q)).slice(0, 3),
    };
  })();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const unreadNotifCount = notifications.filter((n) => n.unread).length;

  // Hide bottom mobile nav on focused checkout, multi-step forms, and auth flows
  const isFocusedFlow =
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/services/request") ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/onboarding");

  const isAuthFullScreen = pathname === "/auth/login";

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F9FF] text-[#071735]">
      <LaunchSplash />
      <a href="#main-content" className="lm-skip-link">
        Skip to main content
      </a>

      {/* Signature 3px LeadMart360 spectrum accent */}
      <div className="lm-spectrum-bar h-[3px] w-full shrink-0" aria-hidden="true" />

      {/* Offline simulation banner */}
      {isOfflineSimulated && (
        <div className="bg-[#FEF7E6] border-b border-[#FDE2A7] px-4 py-2 text-xs font-semibold text-[#9A5B00]">
          <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <WifiOff className="h-4 w-4" />
              You appear to be offline. Local cart & form drafts are safely preserved.
            </span>
            <button
              type="button"
              onClick={() => setIsOfflineSimulated(false)}
              className="rounded-full bg-[#071735] px-3 py-1 text-white"
            >
              Reconnect
            </button>
          </div>
        </div>
      )}

      {/* Main slim white header */}
      {!isAuthFullScreen && (
        <header
          className={`sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-200 ${
            scrolled
              ? "border-[#C5D8F6] bg-white/92 shadow-[0_8px_28px_-14px_rgba(7,23,53,0.16)]"
              : "border-[#DCE6F5] bg-white/95"
          }`}
        >
          <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6">
            {/* Left: Logo + Location */}
            <div className="flex items-center gap-3 shrink-0">
              <Link href="/" aria-label="LeadMart360 Home" className="focus-visible:rounded-lg">
                <LeadMartLogo />
              </Link>

              <button
                type="button"
                onClick={() => setLocationModalOpen(true)}
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-3 text-xs font-semibold text-[#071735] hover:border-[#075CCC] hover:bg-[#EBF4FF]"
                aria-label="Change service location"
              >
                <MapPin className="h-3.5 w-3.5 text-[#FF7900]" />
                <span className="max-w-[110px] truncate">{location.city}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#475569]" />
              </button>
            </div>

            {/* Center: Prioritised search bar with live suggestions (desktop/tablet) */}
            <form onSubmit={handleSearchSubmit} className="relative hidden md:flex flex-1 max-w-md items-center">
              <div className="relative flex w-full items-center">
                <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#475569]" />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => { setSearchFocused(false); setSearchActiveIdx(-1); }, 180)}
                  onChange={(e) => { setSearchQuery(e.target.value); setSearchActiveIdx(-1); }}
                  onKeyDown={(e) => {
                    const count = searchSuggestions.products.length;
                    if (!searchFocused || count === 0) return;
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setSearchActiveIdx((i) => (i + 1) % count);
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setSearchActiveIdx((i) => (i <= 0 ? count - 1 : i - 1));
                    } else if (e.key === "Escape") {
                      setSearchFocused(false);
                      setSearchActiveIdx(-1);
                    } else if (e.key === "Enter" && searchActiveIdx >= 0) {
                      e.preventDefault();
                      const chosen = searchSuggestions.products[searchActiveIdx];
                      if (chosen) {
                        setSearchFocused(false);
                        router.push(`/products/${chosen.slug}`);
                      }
                    }
                  }}
                  placeholder={t(locale, "nav.searchPlaceholder")}
                  aria-label="Search security products"
                  className="h-10 w-full rounded-full border border-[#DCE6F5] bg-[#F6F9FF] pl-10 pr-20 text-sm text-[#071735] placeholder:text-[#64748B] focus:border-[#075CCC] focus:bg-white outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 h-7 rounded-full bg-[#071735] px-3.5 text-xs font-semibold text-white hover:bg-[#0B2A72]"
                >
                  Search
                </button>
              </div>

              {searchFocused && (searchSuggestions.products.length > 0 || searchSuggestions.categories.length > 0) && (
                <div className="lm-dialog-in absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-2xl border border-[#DCE6F5] bg-white p-2 shadow-2xl">
                  {searchSuggestions.categories.length > 0 && (
                    <div className="mb-1 px-2 py-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Solutions</p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {searchSuggestions.categories.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/products?category=${cat.slug}`}
                            className="rounded-full bg-[#EBF4FF] px-2.5 py-1 text-xs font-bold text-[#075CCC] hover:bg-[#DCEBFF]"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                  {searchSuggestions.products.length > 0 && (
                    <div className="divide-y divide-[#EDF3FE]">
                      {searchSuggestions.products.map((p, idx) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          onMouseEnter={() => setSearchActiveIdx(idx)}
                          className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs transition-colors ${
                            searchActiveIdx === idx ? "bg-[#EBF4FF] text-[#075CCC]" : "hover:bg-[#F6F9FF]"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate font-bold text-[#071735]">{p.name}</p>
                            <p className="text-[11px] text-[#64748B]">{p.brand} • {p.modelCode}</p>
                          </div>
                          <span className="font-mono-id shrink-0 font-extrabold text-[#075CCC]">
                            {formatINR(Math.min(...p.offers.map((o) => o.pricePaise)))}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </form>

            {/* Primary Nav Links */}
            <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1 text-sm font-semibold">
              {[
                { href: "/products", label: t(locale, "nav.products") },
                { href: "/services/request", label: t(locale, "nav.install") },
                { href: "/services/requests", label: t(locale, "nav.requests") },
                { href: "/orders", label: t(locale, "nav.orders") },
              ].map((item) => {
                const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-3 py-1.5 transition ${
                      active
                        ? "bg-[#EBF4FF] text-[#075CCC]"
                        : "text-[#334155] hover:bg-[#F6F9FF] hover:text-[#071735]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Language, Wishlist, Cart, Notifications, Account */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setLocale(locale === "en" ? "ml" : "en")}
                className="inline-flex h-9 items-center rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-2.5 text-xs font-bold text-[#071735] hover:border-[#075CCC]"
                aria-label="Switch language between English and Malayalam"
                title="Switch Language (English / മലയാളം)"
              >
                {locale === "en" ? "മലയാളം" : "EN"}
              </button>

              <Link
                href="/account/wishlist"
                aria-label="Wishlist"
                className="relative hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#334155] hover:border-[#075CCC] hover:text-[#075CCC]"
              >
                <Heart className="h-4 w-4" />
                {wishlistIds.length > 0 && (
                  <span className="font-mono-id absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF7900] px-1 text-[10px] font-bold text-white">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              <Link
                href="/cart"
                data-lm-cart-target="true"
                aria-label="Shopping Cart"
                className="lm-btn-press relative flex h-9 w-9 items-center justify-center rounded-full bg-[#071735] text-white hover:bg-[#0B2A72]"
              >
                <ShoppingCart className="h-4 w-4" />
                {cartCount > 0 && (
                  <span
                    className={`font-mono-id absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#10A657] px-1 text-[10px] font-bold text-white ${
                      cartPopping ? "lm-cart-badge-pop" : ""
                    }`}
                  >
                    {cartCount}
                  </span>
                )}
              </Link>

              {isAuthenticated && (
                <Link
                  href="/account/notifications"
                  aria-label="Notifications"
                  className="relative hidden sm:flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#334155] hover:border-[#075CCC]"
                >
                  <Bell className="h-4 w-4" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#FF7900]" />
                  )}
                </Link>
              )}

              {isAuthenticated && user ? (
                <Link
                  href="/dashboard"
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-[#071735] pl-1.5 pr-3 text-xs font-semibold text-white hover:bg-[#0B2A72]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#075CCC] text-[11px] font-bold">
                    {user.initials}
                  </span>
                  <span className="hidden sm:inline max-w-[80px] truncate">{user.fullName.split(" ")[0]}</span>
                </Link>
              ) : (
                <Link
                  href="/auth/login"
                  className="inline-flex h-9 items-center rounded-full bg-[#075CCC] px-3.5 text-xs font-semibold text-white hover:bg-[#054AA8]"
                >
                  {t(locale, "nav.signIn")}
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Search & Location Bar */}
          <div className="flex items-center gap-2 border-t border-[#EDF3FE] px-4 py-2 md:hidden">
            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-[#DCE6F5] bg-[#F6F9FF] px-2.5 text-xs font-semibold text-[#071735]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#FF7900]" />
              <span className="max-w-[72px] truncate">{location.city}</span>
            </button>
            <form onSubmit={handleSearchSubmit} className="relative flex flex-1 items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#64748B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(locale, "nav.searchPlaceholder")}
                aria-label="Search products"
                className="h-9 w-full rounded-full border border-[#DCE6F5] bg-[#F6F9FF] pl-9 pr-3 text-sm text-[#071735] outline-none focus:border-[#075CCC] focus:bg-white"
              />
            </form>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main id="main-content" className={`flex-1 ${!isFocusedFlow ? "pb-20 md:pb-0" : ""}`}>
        {isFocusedFlow ? (
          children
        ) : (
          <div key={pathname} className="lm-page-enter">
            {children}
          </div>
        )}
      </main>

      {/* Floating Product Compare Bar */}
      {compareIds.length > 0 && !isFocusedFlow && (
        <div className="fixed bottom-20 left-1/2 z-30 -translate-x-1/2 md:bottom-6">
          <div className="flex items-center gap-3 rounded-full border border-[#075CCC] bg-[#071735] px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
            <Scale className="h-4 w-4 text-sky-300" />
            <span>{compareIds.length} product{compareIds.length > 1 ? "s" : ""} selected to compare</span>
            <Link
              href="/products?compare=open"
              className="rounded-full bg-[#075CCC] px-3 py-1 text-white hover:bg-[#0085FF]"
            >
              Compare Specs
            </Link>
            <button
              type="button"
              onClick={clearCompare}
              aria-label="Clear comparison"
              className="text-slate-300 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      {!isAuthFullScreen && (
        <footer className="lm-cv-auto mt-16 border-t border-[#0F244D] bg-[#06132E] text-slate-300">
          <div className="lm-spectrum-bar h-[2px] w-full" aria-hidden="true" />
          <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <LeadMartLogo dark />
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                  Kerala&apos;s unified security and smart technology customer marketplace. Compare genuine hardware from verified sellers and book certified installation engineers in one place.
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-sky-200">
                  <span className="h-2 w-2 rounded-full bg-[#10A657]" />
                  {t(locale, "demo.banner")}
                </p>
              </div>

              <div className="md:col-span-3">
                <h3 className="font-display text-sm font-bold text-white">Customer Portal</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li><Link href="/products" className="hover:text-white">Shop Products</Link></li>
                  <li><Link href="/services/request" className="hover:text-white">Request Installation</Link></li>
                  <li><Link href="/orders" className="hover:text-white">My Orders & Tracking</Link></li>
                  <li><Link href="/services/requests" className="hover:text-white">Track My Request</Link></li>
                  <li><Link href="/dashboard" className="hover:text-white">Customer Dashboard</Link></li>
                </ul>
              </div>

              <div className="md:col-span-3">
                <h3 className="font-display text-sm font-bold text-white">Support & Company</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li><Link href="/support" className="hover:text-white">Help & Support Centre</Link></li>
                  <li><Link href="/support/faqs" className="hover:text-white">FAQ Knowledge Centre</Link></li>
                  <li><Link href="/account/warranties" className="hover:text-white">Warranties & Claims</Link></li>
                  <li><Link href="/about" className="hover:text-white">About LeadMart360</Link></li>
                  <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
                </ul>
              </div>

              <div className="md:col-span-2">
                <h3 className="font-display text-sm font-bold text-white">Policies</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li><Link href="/legal/privacy" className="hover:text-white">Privacy Policy</Link></li>
                  <li><Link href="/legal/terms" className="hover:text-white">Terms & Conditions</Link></li>
                  <li><Link href="/legal/shipping" className="hover:text-white">Shipping Policy</Link></li>
                  <li><Link href="/legal/cancellations" className="hover:text-white">Cancellation & Refunds</Link></li>
                  <li><Link href="/system/states" className="hover:text-white">UI States Gallery</Link></li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
              <p>© 2026 LeadMart360 Technologies. Customer Portal.</p>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#FF7900]" />
                <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                <span className="h-2 w-2 rounded-full bg-[#0085FF]" />
                <span className="h-2 w-2 rounded-full bg-[#10A657]" />
                <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
              </div>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile Bottom Navigation (hidden on checkout / multi-step forms / auth) */}
      {!isFocusedFlow && (
        <nav
          aria-label="Mobile navigation"
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DCE6F5] bg-white/95 backdrop-blur-md md:hidden"
        >
          <div className="grid h-16 grid-cols-5">
            {[
              { href: "/", label: t(locale, "nav.home"), icon: Home },
              { href: "/products", label: t(locale, "nav.products"), icon: Package },
              { href: "/services/request", label: t(locale, "nav.install"), icon: Wrench },
              { href: "/orders", label: t(locale, "nav.activity"), icon: Activity },
              { href: isAuthenticated ? "/account" : "/auth/login", label: t(locale, "nav.account"), icon: User },
            ].map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                    active ? "text-[#075CCC]" : "text-[#475569]"
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-[3px] w-8 rounded-b-full bg-gradient-to-r from-[#075CCC] to-[#0085FF]"
                    />
                  )}
                  <Icon className={`h-5 w-5 transition-transform duration-200 ${active ? "-translate-y-0.5" : ""}`} />
                  <span className="max-w-[68px] truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      {/* Modals (code-split & mounted only when opened) */}
      {locationModalOpen && <LocationModal />}
      {authModalOpen && <QuickAuthModal />}

      {/* Accessible Toast Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 top-20 z-50 flex w-full max-w-sm flex-col gap-2"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="lm-dialog-in pointer-events-auto flex items-center gap-3 rounded-2xl border border-[#DCE6F5] bg-white px-4 py-3 text-sm font-medium text-[#071735] shadow-xl"
          >
            {toast.tone === "success" && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10A657]" />}
            {toast.tone === "info" && <Info className="h-4 w-4 shrink-0 text-[#075CCC]" />}
            {toast.tone === "warning" && <AlertTriangle className="h-4 w-4 shrink-0 text-[#FF7900]" />}
            {toast.tone === "error" && <AlertTriangle className="h-4 w-4 shrink-0 text-[#DC2626]" />}
            <span className="flex-1">{toast.title}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[#64748B] hover:text-[#071735]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
