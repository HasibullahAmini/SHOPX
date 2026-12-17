import { NavLink, Link, useLocation } from "react-router-dom";

import { Home, LayoutGrid, Heart, ShoppingBag, UserRound } from "lucide-react";

import { useCartStore } from "../../store/cartStore";
import { useWishlistStore } from "../../store/wishlistStore";

const navItems = [
  {
    name: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "Categories",
    href: "/#categories",
    icon: LayoutGrid,
  },
  {
    name: "Wishlist",
    href: "/wishlist",
    icon: Heart,
  },
  {
    name: "Cart",
    href: "/cart",
    icon: ShoppingBag,
  },
];

function MobileBottomNav() {
  const location = useLocation();

  // Get real cart quantity
  const cartCount = useCartStore((state) => state.getTotalItems());

  // Get wishlist quantity
  const wishlistCount = useWishlistStore((state) => state.items.length);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 z-[60] w-full border-t border-border/70 bg-white/90 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur-2xl transition-colors duration-300 dark:bg-[#17221c]/95 md:hidden"
      style={{
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="mx-auto grid h-[68px] max-w-lg grid-cols-5">
        {/* Navigation Items */}
        {navItems.map((item) => {
          const Icon = item.icon;

          const isCategories = item.name === "Categories";

          const isActive = isCategories
            ? location.pathname === "/" && location.hash === "#categories"
            : undefined;

          const linkClass = (active: boolean) =>
            `relative flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              active
                ? "text-primary dark:text-green-400"
                : "text-muted hover:text-primary dark:hover:text-green-400"
            }`;

          return isCategories ? (
            <Link
              key={item.name}
              to={item.href}
              aria-current={isActive ? "page" : undefined}
              className={linkClass(Boolean(isActive))}
            >
              <div className="relative">
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>

              <span
                className={`text-[10px] ${
                  isActive ? "font-bold" : "font-medium"
                }`}
              >
                {item.name}
              </span>

              {isActive && (
                <span className="absolute bottom-1 h-1 w-1 rounded-full bg-primary dark:bg-green-400" />
              )}
            </Link>
          ) : (
            <NavLink
              key={item.name}
              to={item.href}
              end={item.name === "Home"}
              className={({ isActive }) => linkClass(isActive)}
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <Icon
                      size={22}
                      strokeWidth={isActive ? 2.5 : 1.8}
                      className={
                        item.name === "Wishlist" && wishlistCount > 0
                          ? "fill-red-500 text-red-500"
                          : ""
                      }
                    />

                    {/* Wishlist Badge */}
                    {item.name === "Wishlist" && wishlistCount > 0 && (
                      <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                        {wishlistCount > 99 ? "99+" : wishlistCount}
                      </span>
                    )}

                    {/* Cart Badge */}
                    {item.name === "Cart" && cartCount > 0 && (
                      <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white">
                        {cartCount > 99 ? "99+" : cartCount}
                      </span>
                    )}
                  </div>

                  <span
                    className={`text-[10px] ${
                      isActive ? "font-bold" : "font-medium"
                    }`}
                  >
                    {item.name}
                  </span>

                  {isActive && (
                    <span className="absolute bottom-1 h-1 w-1 rounded-full bg-primary dark:bg-green-400" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}

        {/* Account - Coming Soon */}
        <button
          type="button"
          disabled
          title="Account page coming soon"
          aria-label="Account page coming soon"
          className="flex flex-col items-center justify-center gap-1 text-muted opacity-60"
        >
          <UserRound size={22} strokeWidth={1.8} />

          <span className="text-[10px] font-medium">Account</span>
        </button>
      </div>
    </nav>
  );
}

export default MobileBottomNav;
