import { ArrowRight } from "lucide-react";

function AnnouncementBar() {
  return (
    <div className="bg-primary px-4 py-2.5 text-center text-xs font-medium text-white sm:text-sm">
      <p className="flex items-center justify-center gap-2">
        Free shipping on orders over $100.
        <a
          href="#products"
          className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 transition hover:text-green-200"
        >
          Shop Now
          <ArrowRight size={14} />
        </a>
      </p>
    </div>
  );
}

export default AnnouncementBar;
