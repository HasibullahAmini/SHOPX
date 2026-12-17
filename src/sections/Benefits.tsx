import { Truck, ShieldCheck, RefreshCcw, Headphones } from "lucide-react";

const benefits = [
  {
    id: 1,
    title: "Free Shipping",
    description: "Enjoy free delivery on orders over $50.",
    icon: Truck,
  },
  {
    id: 2,
    title: "Secure Payments",
    description: "Your payments are always safe and protected.",
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: "Easy Returns",
    description: "Simple and hassle-free returns within 30 days.",
    icon: RefreshCcw,
  },
  {
    id: 4,
    title: "24/7 Support",
    description: "Our support team is always here to help.",
    icon: Headphones,
  },
];

function Benefits() {
  return (
    <section className="bg-[#fafaf7] px-4 py-20 transition-colors duration-300 dark:bg-[#101914] md:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.id}
              className="group flex items-start gap-4 rounded-2xl border border-white/70 bg-white/65 p-6 shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary transition group-hover:bg-primary group-hover:text-white dark:bg-primary/20 dark:text-green-400">
                <Icon size={23} strokeWidth={1.7} />
              </div>

              <div>
                <h3 className="font-semibold text-text dark:text-white">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted dark:text-gray-400">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Benefits;
