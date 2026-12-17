import { Link } from "react-router-dom";
import { Camera, MessageCircle, Play, ArrowRight } from "lucide-react";

const footerLinks = {
  shop: [
    { name: "All Products", path: "/products" },
    { name: "Electronics", path: "/products?category=electronics" },
    { name: "Fashion", path: "/products?category=fashion" },
    { name: "Home & Living", path: "/products?category=home-living" },
    { name: "Accessories", path: "/products?category=accessories" },
  ],

  support: [
    { name: "Contact Us", path: "/contact" },
    { name: "FAQs", path: "/faq" },
    { name: "Shipping Information", path: "/shipping" },
    { name: "Returns & Exchanges", path: "/returns" },
    { name: "Privacy Policy", path: "/privacy" },
  ],
};

function Footer() {
  return (
    <footer className="border-t border-border bg-surface/80 pb-24 backdrop-blur-xl transition-colors duration-300 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="text-3xl font-bold tracking-tight text-primary transition hover:opacity-80"
            >
              SHOPX<span className="text-primary/40">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
              Shop Better. Live Brighter. Discover quality products that make
              everyday living more enjoyable.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {[Camera, MessageCircle, Play].map((Icon, index) => (
                <button
                  key={index}
                  type="button"
                  disabled
                  aria-label={`Social media ${index + 1} coming soon`}
                  title="Coming soon"
                  className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full border border-border bg-background/70 text-muted opacity-60 shadow-sm backdrop-blur-xl"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-semibold text-text">Shop</h3>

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

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-text">Customer Support</h3>

            <ul className="mt-5 space-y-4">
              {footerLinks.support.map((link) => (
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

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-text">Stay in the Loop</h3>

            <p className="mt-5 text-sm leading-7 text-muted">
              Subscribe to receive updates about new products and exclusive
              offers.
            </p>

            <form
              onSubmit={(event) => event.preventDefault()}
              className="mt-5 flex overflow-hidden rounded-full border border-border bg-background/70 p-1 shadow-sm backdrop-blur-xl transition-colors"
            >
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Your email address"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm text-text outline-none placeholder:text-muted"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-dark"
              >
                <ArrowRight size={18} />
              </button>
            </form>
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
