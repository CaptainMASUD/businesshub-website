import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { products } from "@/data/products";

export const metadata = {
  title: "ERP Products | Business Hub BD",
  description:
    "Explore Business Hub SUITE and SUITE LITE ERP products and choose the right business management system for your operation.",
  alternates: {
    canonical: "/products",
  },
};

function ProductCard({ product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block overflow-hidden rounded-[1.55rem] border border-[#E7E9F2] bg-[#FBFCFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9C5FF] hover:bg-white hover:shadow-[0_18px_40px_rgba(79,70,229,0.09)]"
    >
      <div className="relative flex h-[170px] items-center justify-center overflow-hidden border-b border-[#EEF0F6] bg-white px-6 py-5 sm:h-[185px] lg:h-[205px]">
        <img
          src={product.logo}
          alt={`${product.name} logo`}
          className="relative z-10 h-full w-full scale-[1.05] object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.08]"
        />
      </div>

      <div className="p-5 sm:p-5">
        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0">
            <h2 className="text-[1.5rem] font-extrabold tracking-[-0.04em] text-[#111827] sm:text-[1.7rem]">
              {product.shortName}
            </h2>

            <p className="mt-2 max-w-xl text-[12px] font-medium leading-5 text-[#667085] sm:text-[12.5px]">
              {product.id === "suite"
                ? "A complete ERP for growing and enterprise businesses that need connected departments, stronger automation and scalable operations."
                : "A simpler ERP for small and medium businesses that need essential tools for people, inventory, purchases, sales and accounting."}
            </p>
          </div>

          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E4E7F0] bg-white text-[#4F46E5] transition-all duration-300 group-hover:border-[#4F46E5] group-hover:bg-[#4F46E5] group-hover:text-white">
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#111827]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#EEF0F6] bg-[#FBFCFF] px-5 pb-10 pt-[122px] sm:px-6 sm:pb-12 sm:pt-[132px] lg:px-8 lg:pb-14">
        <div
          className="pointer-events-none absolute inset-0 opacity-55"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 10%, rgba(79,70,229,0.09), transparent 28%), radial-gradient(circle at 82% 18%, rgba(139,92,246,0.07), transparent 26%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[11px] font-extrabold text-[#4F46E5]">
              Business Hub ERP Products
            </p>

            <h1 className="mx-auto mt-4 max-w-4xl text-[2.25rem] font-extrabold leading-[0.98] tracking-[-0.065em] text-[#111827] sm:text-[3.2rem] lg:text-[4.1rem]">
              Choose the ERP built
              <span className="block text-[#4F46E5]">
                for your way of working.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-[13px] font-medium leading-7 text-[#667085] sm:text-[15px]">
              Explore SUITE for complete ERP operations or SUITE LITE for a
              simpler SME-focused experience.
            </p>
          </div>
        </div>
      </section>

      {/* Product cards */}
      <section className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 lg:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
