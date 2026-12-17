import { ArrowRight } from "lucide-react";

function PromoBanner() {
  return (
    <section className="bg-[#fafaf7] px-4 py-16 transition-colors duration-300 dark:bg-[#101914] md:px-8">
      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 overflow-hidden rounded-[2rem] border border-white/20 bg-gradient-to-br from-[#174d35] to-[#103524] px-8 py-14 text-white shadow-2xl shadow-primary/15 md:flex-row md:px-16 md:py-16">
        <div className="relative z-10 max-w-xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-green-200">
            Limited Time Offer
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
            Make Your Everyday
            <br />
            Shopping Special.
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-green-100 md:text-base">
            Discover exceptional products and enjoy exclusive savings on
            selected collections.
          </p>

          <a
            href="#products"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-primary transition hover:-translate-y-1 hover:bg-green-50"
          >
            Explore Collection
            <ArrowRight size={18} />
          </a>
        </div>

        {/* Offer Circle */}
        <div className="relative z-10 flex h-48 w-48 shrink-0 flex-col items-center justify-center rounded-full border border-white/30 bg-white/10 shadow-inner backdrop-blur-2xl md:h-60 md:w-60">
          <span className="text-sm font-medium uppercase tracking-widest text-green-100">
            Special Offer
          </span>

          <span className="mt-1 text-6xl font-bold md:text-7xl">30%</span>

          <span className="text-lg font-semibold">OFF</span>
        </div>

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 right-40 h-80 w-80 rounded-full border border-white/10" />
      </div>
    </section>
  );
}

export default PromoBanner;
