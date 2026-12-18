import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight, Heart } from "lucide-react";

const footerLinks = {
  shop: [
    { name: "All Products", path: "/products" },
    { name: "Categories", path: "/categories" },
    { name: "Wishlist", path: "/wishlist" },
    { name: "Shopping Cart", path: "/cart" },
  ],

  explore: [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Electronics", path: "/products?category=electronics" },
    { name: "Fashion", path: "/products?category=fashion" },
  ],
};

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12Z"
      />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-surface/80 backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="inline-block text-3xl font-bold tracking-tight text-primary transition hover:opacity-80"
            >
              SHOPX<span className="text-primary/40">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
              Shop Better. Live Brighter. Discover quality products that make
              everyday living more enjoyable.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs font-medium tracking-widest text-muted">
              <Heart size={15} className="text-primary" />
              EXPLORE. DISCOVER. ENJOY.
            </div>
          </div>

          {/* Shopping Links */}
          <div>
            <h3 className="font-semibold text-text">Shopping</h3>

            <ul className="mt-5 space-y-4">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted transition hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-semibold text-text">Explore</h3>

            <ul className="mt-5 space-y-4">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted transition hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* GitHub Profile */}
          <div>
            <h3 className="font-semibold text-text">Developer</h3>

            <p className="mt-5 text-sm leading-7 text-muted">
              Interested in my work and projects? Find me on GitHub.
            </p>

            <a
              href="https://github.com/Hasibullahamini"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Hasibullahamini GitHub profile"
              className="group mt-5 flex items-center gap-3 rounded-2xl border border-border bg-background/70 p-4 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-transform duration-300 group-hover:scale-105">
                <GitHubIcon />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-text">
                  Find me on GitHub
                </p>

                <p className="mt-1 truncate text-sm text-muted">
                  @Hasibullahamini
                </p>
              </div>

              <ExternalLink
                size={18}
                className="shrink-0 text-muted transition group-hover:text-primary"
              />
            </a>

            <a
              href="https://github.com/Hasibullahamini"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:gap-3"
            >
              View my profile
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} SHOPX. All rights reserved.
          </p>

          <p className="text-sm text-muted">Shop Better. Live Brighter.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
