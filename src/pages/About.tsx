import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  ShieldCheck,
  Star,
  Truck,
  Target,
  Users,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: ShieldCheck,
    title: "Quality First",
    description:
      "We focus on offering quality products that bring value and reliability to everyday life.",
  },
  {
    icon: Heart,
    title: "Customer Focus",
    description:
      "Your satisfaction matters. We aim to make every shopping experience simple and enjoyable.",
  },
  {
    icon: Star,
    title: "Better Experience",
    description:
      "From discovering products to completing your order, we value a smooth shopping journey.",
  },
  {
    icon: Truck,
    title: "Convenience",
    description:
      "We make it easier to explore different product categories in one convenient place.",
  },
];

const highlights = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To make online shopping easier by bringing useful products and a simple shopping experience together.",
  },
  {
    icon: Users,
    title: "Our Customers",
    description:
      "We put customers at the center of everything we build, focusing on convenience, clarity, and trust.",
  },
  {
    icon: Sparkles,
    title: "Our Vision",
    description:
      "To create a shopping destination where discovering everyday essentials feels effortless.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-background text-text transition-colors duration-300">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-20 sm:py-28 md:px-8">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Discover SHOPX
          </span>

          <h1 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl md:text-7xl">
            Shopping Made
            <span className="block text-primary">Better & Brighter.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
            Welcome to SHOPX, your destination for discovering quality products.
            We believe online shopping should be simple, enjoyable, and
            convenient.
          </p>

          <Link
            to="/products"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-1 hover:bg-primary-dark"
          >
            Explore Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-4 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              A Better Way to Shop
            </h2>

            <p className="mt-6 text-sm leading-8 text-muted sm:text-base">
              SHOPX is an e-commerce project built around one simple idea:
              making product discovery easier and more enjoyable.
            </p>

            <p className="mt-4 text-sm leading-8 text-muted sm:text-base">
              From electronics and fashion to home essentials and accessories,
              our goal is to bring different shopping categories together in one
              clean and convenient experience.
            </p>

            <p className="mt-4 text-sm leading-8 text-muted sm:text-base">
              We continue improving SHOPX with a focus on design, usability, and
              the needs of modern online shoppers.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-primary/10 blur-2xl" />

            <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[2rem] border border-border bg-surface p-8 shadow-xl sm:min-h-[380px] sm:p-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white">
                <Sparkles size={32} />
              </div>

              <div>
                <h3 className="text-3xl font-bold text-primary sm:text-4xl">
                  SHOPX.
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Shop Better. Live Brighter.
                </p>

                <div className="mt-7 h-1 w-20 rounded-full bg-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Customers and Vision */}
      <section className="bg-primary/[0.04] px-4 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              What Drives Us
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Our Purpose</h2>

            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Everything we do is guided by our commitment to a better shopping
              experience.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-3xl border border-border bg-surface p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              What Matters to Us
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="rounded-3xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 font-bold">{value.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 pt-8 md:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to Discover SHOPX?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Explore our collection and discover products that make everyday
            living better.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-primary transition hover:-translate-y-1 hover:bg-gray-100"
          >
            Start Shopping
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
