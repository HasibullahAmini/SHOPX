import {
  ArrowRight,
  Sparkles,
  Truck,
  ShieldCheck,
  Headset,
} from "lucide-react";

import { Link } from "react-router-dom";

function Hero() {
  const benefits = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "On all orders",
    },
    {
      icon: ShieldCheck,
      title: "Secure Payment",
      description: "100% safe",
    },
    {
      icon: Headset,
      title: "24/7 Support",
      description: "We're here to help",
    },
  ];

  return (
    <section className="bg-background px-3 pb-8 pt-5 transition-colors duration-300 sm:px-5 sm:pb-12 sm:pt-7 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Main Hero Banner */}
        <div className="relative isolate overflow-hidden rounded-[1.5rem] bg-[#f0f4ef] dark:bg-[#1b2921] sm:rounded-[2rem]">
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

          <div className="grid min-h-[520px] items-center md:grid-cols-2 lg:min-h-[540px]">
            {/* LEFT CONTENT */}
            <div className="relative z-20 px-6 pb-8 pt-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/60 px-4 py-2 dark:border-green-400/20 dark:bg-white/5">
                <Sparkles
                  size={15}
                  className="text-primary dark:text-green-400"
                />

                <span className="text-xs font-semibold text-primary dark:text-green-400">
                  New Arrival
                </span>
              </div>

              {/* Heading */}
              <h1 className="mt-7 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#10251a] dark:text-white min-[400px]:text-5xl sm:text-6xl lg:text-[4.5rem]">
                Shop Smart.
                <br />
                <span className="text-primary dark:text-green-400">
                  Live Better.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-5 max-w-md text-sm leading-7 text-[#5f6b63] dark:text-gray-400 sm:text-base sm:leading-8">
                Discover the latest tech, fashion and more with unbeatable
                quality and great prices.
              </p>

              {/* CTA Button */}
              <div className="mt-7">
                <Link
                  to="/products"
                  className="inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition duration-300 hover:-translate-y-1 hover:bg-primary-dark dark:bg-green-600 dark:hover:bg-green-500 sm:px-9"
                >
                  Shop Now
                  <ArrowRight size={19} />
                </Link>
              </div>

              {/* Benefits */}
              <div className="mt-10 grid grid-cols-3 gap-3 border-t border-[#dce5dc] pt-6 dark:border-white/10 sm:mt-12 sm:gap-5 sm:pt-7">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <div key={benefit.title} className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Icon
                          size={21}
                          className="shrink-0 text-primary dark:text-green-400"
                        />

                        <span className="text-[10px] font-bold text-[#26372c] dark:text-gray-200 sm:text-xs">
                          {benefit.title}
                        </span>
                      </div>

                      <p className="mt-1.5 pl-7 text-[9px] text-[#758078] dark:text-gray-400 sm:text-xs">
                        {benefit.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT PRODUCT IMAGE */}
            <div className="relative min-h-[280px] overflow-hidden sm:min-h-[380px] md:absolute md:inset-y-0 md:right-0 md:w-[55%]">
              <img
                src="/images/download.png"
                alt="Smartphone, laptop, smartwatch and wireless earbuds"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Soft Image Blend */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f0f4ef]/80 via-transparent to-transparent md:from-[#f0f4ef]/50 dark:from-[#1b2921]/70 dark:md:from-[#1b2921]/40" />
            </div>
          </div>

          {/* Decorative Slide Indicators */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 md:left-[35%]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-primary dark:bg-green-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/25 dark:bg-white/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/25 dark:bg-white/30" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
