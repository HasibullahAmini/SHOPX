import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  UserRound,
  Sun,
  Moon,
  Home,
  Grid2X2,
  Package,
  Info,
  ChevronRight,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router-dom";

import { useTheme } from "../../context/ThemeContext";
import { useCartStore } from "../../store/cartStore";
import { useWishlistStore } from "../../store/wishlistStore";

const navigationLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "Categories", href: "/categories", icon: Grid2X2 },
  { name: "Products", href: "/products", icon: Package },
  { name: "About", href: "/about", icon: Info },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Search states
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const lastScrollY = useRef(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const { theme, toggleTheme } = useTheme();

  // Global cart quantity
  const cartCount = useCartStore((state) => state.getTotalItems());

  // Global wishlist quantity
  const wishlistCount = useWishlistStore((state) => state.items.length);

  const isDarkMode = theme === "dark";

  // Close menus when navigating
  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsSearchOpen(false);
    setIsVisible(true);
    lastScrollY.current = window.scrollY;
  };

  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  // Close menus using Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Smart Navbar scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 80 || isMenuOpen || isSearchOpen) {
        setIsVisible(true);
      } else {
        const difference = currentScrollY - lastScrollY.current;

        if (difference > 8) {
          setIsVisible(false);
        }

        if (difference < -8) {
          setIsVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMenuOpen, isSearchOpen]);

  // Open and close search
  const handleSearchToggle = () => {
    setIsMenuOpen(false);
    setIsSearchOpen((previous) => !previous);
  };

  // Submit product search
  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) {
      searchInputRef.current?.focus();
      return;
    }

    navigate(`/products?search=${encodeURIComponent(query)}`);

    setIsSearchOpen(false);
    setSearchQuery("");
  };

  // Check active navigation link
  const isActiveLink = (href: string) => {
    if (href === "/") return location.pathname === "/";

    if (href === "/products") {
      return location.pathname.startsWith("/products");
    }

    if (href === "/categories") {
      return location.pathname === "/categories";
    }

    if (href === "/about") {
      return location.pathname === "/about";
    }

    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 px-2 pt-2 transition-transform duration-300 ease-in-out sm:px-3 sm:pt-3 md:px-6 md:pt-4 ${
        isVisible ? "translate-y-0" : "-translate-y-[120%]"
      }`}
    >
      <div className="relative mx-auto max-w-7xl">
        {/* Main Navbar */}
        <div className="relative z-50 rounded-2xl border border-white/70 bg-white/85 shadow-[0_8px_30px_rgba(23,77,53,0.08)] backdrop-blur-2xl transition-colors duration-300 dark:border-white/10 dark:bg-[#17221c]/95">
          <div className="flex items-center justify-between gap-2 px-3 py-3 sm:px-4 md:px-6 lg:px-8 lg:py-4">
            {/* Logo */}
            <Link
              to="/"
              onClick={closeMenus}
              aria-label="SHOPX home"
              className="shrink-0 text-2xl font-bold tracking-tight text-primary transition hover:opacity-80 sm:text-3xl dark:text-green-400"
            >
              SHOPX<span className="text-green-500">.</span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-1 rounded-full border border-white/70 bg-white/50 p-1.5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5 md:flex"
            >
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={closeMenus}
                  aria-current={isActiveLink(link.href) ? "page" : undefined}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-all duration-300 lg:px-4 ${
                    isActiveLink(link.href)
                      ? "bg-primary/10 text-primary dark:bg-green-500/10 dark:text-green-400"
                      : "text-gray-600 hover:bg-white hover:text-primary dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-green-400"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Navbar Actions */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-2.5">
              {/* Desktop Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  isDarkMode ? "Switch to light mode" : "Switch to dark mode"
                }
                aria-pressed={isDarkMode}
                title={isDarkMode ? "Light Mode" : "Dark Mode"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/60 text-gray-700 shadow-sm transition hover:scale-105 hover:text-primary sm:h-10 sm:w-10 dark:border-white/10 dark:bg-white/5 dark:text-yellow-400"
              >
                {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
              </button>

              {/* Search Button */}
              <button
                type="button"
                onClick={handleSearchToggle}
                aria-label="Search products"
                aria-expanded={isSearchOpen}
                aria-controls="navbar-search"
                title="Search"
                className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition hover:scale-105 sm:h-10 sm:w-10 ${
                  isSearchOpen
                    ? "border-primary bg-primary text-white dark:border-green-500 dark:bg-green-500"
                    : "border-white/80 bg-white/60 text-gray-700 hover:bg-white hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-gray-200"
                }`}
              >
                {isSearchOpen ? <X size={19} /> : <Search size={19} />}
              </button>

              {/* Desktop Actions */}
              <div className="hidden items-center gap-2 md:flex lg:gap-3">
                {/* Wishlist */}
                <Link
                  to="/wishlist"
                  aria-label={`Wishlist, ${wishlistCount} saved products`}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/60 text-gray-700 shadow-sm transition hover:scale-105 hover:text-red-500 dark:border-white/10 dark:bg-white/5 dark:text-gray-200"
                >
                  <Heart
                    size={20}
                    aria-hidden="true"
                    className={
                      wishlistCount > 0 ? "fill-red-500 text-red-500" : ""
                    }
                  />

                  {wishlistCount > 0 && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white"
                    >
                      {wishlistCount > 99 ? "99+" : wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Account */}
                <button
                  type="button"
                  aria-label="Account"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/60 text-gray-700 shadow-sm transition hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-gray-200"
                >
                  <UserRound size={20} aria-hidden="true" />
                </button>
              </div>

              {/* Shopping Cart */}
              <Link
                to="/cart"
                aria-label={`Shopping cart, ${cartCount} items`}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/60 text-gray-700 shadow-sm transition hover:scale-105 hover:text-primary sm:h-10 sm:w-10 dark:border-white/10 dark:bg-white/5 dark:text-gray-200"
              >
                <ShoppingBag size={19} aria-hidden="true" />

                {cartCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white"
                  >
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                type="button"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                onClick={() => {
                  setIsSearchOpen(false);
                  setIsMenuOpen(!isMenuOpen);
                }}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/60 text-gray-700 shadow-sm transition hover:bg-white hover:text-primary sm:h-10 sm:w-10 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 md:hidden"
              >
                {isMenuOpen ? <X size={21} /> : <Menu size={21} />}

                {wishlistCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-red-500 dark:border-[#17221c]"
                  />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search Dropdown */}
        <div
          id="navbar-search"
          aria-hidden={!isSearchOpen}
          className={`absolute left-0 right-0 top-full z-[60] mt-3 transition-all duration-300 ${
            isSearchOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0"
          }`}
        >
          <form
            onSubmit={handleSearch}
            aria-label="Product search"
            className="mx-auto flex max-w-2xl items-center gap-3 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-[0_15px_50px_rgba(23,77,53,0.15)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#17221c]/95"
          >
            <Search
              size={21}
              aria-hidden="true"
              className="shrink-0 text-primary dark:text-green-400"
            />

            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products, brands..."
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-text outline-none placeholder:text-muted"
              aria-label="Search products"
              tabIndex={isSearchOpen ? 0 : -1}
            />

            <button
              type="submit"
              className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark dark:bg-green-500 dark:text-[#102016] dark:hover:bg-green-400"
            >
              Search
            </button>
          </form>
        </div>

        {/* Mobile Backdrop */}
        {isMenuOpen && (
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] md:hidden"
          />
        )}

        {/* Mobile Navigation Drawer */}
        <div
          id="mobile-navigation"
          aria-hidden={!isMenuOpen}
          className={`absolute left-0 right-0 top-full z-50 mt-3 max-h-[calc(100dvh-6rem)] origin-top overflow-y-auto rounded-3xl border border-white/80 bg-[#fffefa] shadow-[0_20px_60px_rgba(15,40,25,0.18)] transition-all duration-300 dark:border-white/10 dark:bg-[#17221c] md:hidden ${
            isMenuOpen
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-3 scale-[0.98] opacity-0"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-white/10">
            <div>
              <p className="text-sm font-bold text-text">Explore SHOPX</p>

              <p className="mt-0.5 text-xs text-muted">
                Discover your next favorite
              </p>
            </div>

            <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary dark:text-green-400">
              Menu
            </span>
          </div>

          {/* Navigation Links */}
          <div className="p-3">
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Navigation
            </p>

            <nav aria-label="Mobile navigation" className="space-y-1">
              {navigationLinks.map((link) => {
                const Icon = link.icon;
                const isActive = isActiveLink(link.href);

                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={closeMenus}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex items-center justify-between rounded-2xl px-3 py-3.5 transition-all duration-200 ${
                      isActive
                        ? "bg-primary/10 text-primary dark:bg-green-500/10 dark:text-green-400"
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/5"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                          isActive
                            ? "bg-primary text-white dark:bg-green-500 dark:text-[#102016]"
                            : "bg-gray-100 text-gray-600 group-hover:bg-primary/10 group-hover:text-primary dark:bg-white/5 dark:text-gray-300"
                        }`}
                      >
                        <Icon size={19} />
                      </span>

                      <span className="text-sm font-semibold">{link.name}</span>
                    </span>

                    <ChevronRight
                      size={17}
                      aria-hidden="true"
                      className="text-muted transition group-hover:translate-x-1"
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Account Section */}
          <div className="mx-3 border-t border-gray-100 pt-3 dark:border-white/10">
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              Your Account
            </p>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              onClick={closeMenus}
              aria-label={`My Wishlist, ${wishlistCount} saved products`}
              className="flex items-center justify-between rounded-2xl px-3 py-3 transition hover:bg-gray-100 dark:hover:bg-white/5"
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-500/10"
                >
                  <Heart
                    size={19}
                    className={wishlistCount > 0 ? "fill-current" : ""}
                  />
                </span>

                <span className="text-sm font-semibold text-text">
                  My Wishlist
                </span>
              </span>

              {wishlistCount > 0 && (
                <span
                  aria-hidden="true"
                  className="flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-2 text-xs font-bold text-white"
                >
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDarkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              aria-pressed={isDarkMode}
              className="mt-1 flex w-full items-center justify-between rounded-2xl px-3 py-3 transition hover:bg-gray-100 dark:hover:bg-white/5"
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-400/10 dark:text-yellow-400"
                >
                  {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
                </span>

                <span className="text-sm font-semibold text-text">
                  {isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                </span>
              </span>

              <span
                aria-hidden="true"
                className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-semibold text-muted dark:bg-white/10"
              >
                {isDarkMode ? "Dark" : "Light"}
              </span>
            </button>
          </div>

          {/* Drawer Footer */}
          <div className="mt-3 border-t border-gray-100 bg-gray-50/80 px-5 py-4 dark:border-white/10 dark:bg-black/10">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wide text-primary dark:text-green-400">
                SHOPX.
              </span>

              <span className="text-[10px] text-muted">
                Shop smarter. Live better.
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
