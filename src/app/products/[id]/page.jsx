import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Database,
  FileBarChart2,
  Gauge,
  Layers3,
  PackageCheck,
  ReceiptText,
  ShieldCheck,
  UsersRound,
  Workflow,
  Zap,
} from "lucide-react";

import { getAllProductIds, getProductById, products } from "@/data/products";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://businesshubbd.com";

const moduleIcons = {
  crm: Gauge,
  purchase: ClipboardList,
  accounting: CircleDollarSign,
  supplier: PackageCheck,
  sales: FileBarChart2,
  payroll: ReceiptText,
  inventory: Database,
  "access-control": ShieldCheck,
  administration: Layers3,
};

export function generateStaticParams() {
  return getAllProductIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found | Business Hub BD",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonical = `${siteUrl}/products/${product.id}`;

  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      url: canonical,
      siteName: "Business Hub BD",
      type: "website",
      images: [
        {
          url: product.bannerImage || product.logo,
          alt: `${product.name} product image`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.seo.title,
      description: product.seo.description,
      images: [product.bannerImage || product.logo],
    },
  };
}

function ProductLogo({ product, compact = false }) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-[1rem] border border-[#ECEEF7] bg-white ${
        compact ? "h-[78px] w-[128px] p-2" : "h-[118px] w-[194px] p-3"
      }`}
    >
      <img
        src={product.logo}
        alt={`${product.name} logo`}
        className="h-full w-full object-contain mix-blend-multiply"
      />
    </div>
  );
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) notFound();

  const otherProduct = products.find((item) => item.id !== product.id);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: product.seo.description,
    image: product.bannerImage || product.logo,
    url: `${siteUrl}/products/${product.id}`,
    brand: {
      "@type": "Brand",
      name: "Business Hub BD",
    },
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#EEF0F6] bg-[#FBFCFF] px-5 pb-14 pt-[116px] sm:px-6 sm:pb-16 sm:pt-[126px] lg:px-8 lg:pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-55"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(circle at 14% 8%, rgba(79,70,229,0.09), transparent 27%), radial-gradient(circle at 88% 18%, rgba(139,92,246,0.07), transparent 25%)",
          }}
        />

        <div className="relative mx-auto max-w-7xl">
          {/* Back */}
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full px-1 py-2 text-[11px] font-extrabold text-[#667085] transition hover:text-[#4F46E5]"
          >
            <ArrowLeft
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            All Products
          </Link>

          {/* Product banner — image only */}
          {product.bannerImage && (
            <div className="mt-5 overflow-hidden rounded-[1.35rem] border border-[#E6E9F2] bg-white shadow-[0_18px_46px_rgba(15,23,42,0.07)] sm:mt-6 sm:rounded-[1.6rem]">
              <div className="relative aspect-[3/1] w-full overflow-hidden bg-white">
                <img
                  src={product.bannerImage}
                  alt={`${product.name} banner`}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              </div>
            </div>
          )}

          {/* Product information */}
          <div className={`${product.bannerImage ? "mt-10 sm:mt-12" : "mt-8"} mx-auto max-w-4xl text-center`}>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span className="rounded-full border border-[#DDDDF8] bg-[#EEF2FF] px-3.5 py-1.5 text-[10px] font-extrabold text-[#4F46E5]">
                {product.hero.eyebrow}
              </span>

              <span className="text-[11px] font-bold text-[#7A8295]">
                {product.audience}
              </span>
            </div>

            <h1 className="mx-auto mt-5 max-w-3xl text-[2.35rem] font-extrabold leading-[1.04] tracking-[-0.05em] text-[#111827] sm:text-[2.9rem] lg:text-[3.35rem]">
              {product.hero.title}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[13px] font-medium leading-6 text-[#667085] sm:text-[14px] sm:leading-7">
              {product.hero.description}
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-6 py-3 text-[12px] font-extrabold text-white shadow-[0_12px_26px_rgba(79,70,229,0.17)] transition hover:-translate-y-0.5 hover:bg-[#4338CA] sm:w-auto"
              >
                Request {product.shortName} Demo
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#subscriptions"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DDE1ED] bg-white px-6 py-3 text-[12px] font-extrabold text-[#4F46E5] transition hover:border-[#C8C4FF] hover:bg-[#F8F8FF] sm:w-auto"
              >
                View Subscription
                <ChevronRight size={13} />
              </a>
            </div>

            {/* Compact highlights */}
            <div className="mx-auto mt-10 grid max-w-4xl gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {product.highlights.map((item) => (
                <div
                  key={item}
                  className="flex min-h-[54px] items-center justify-center gap-2.5 rounded-[1rem] border border-[#E8EAF2] bg-white px-3.5 py-3 text-center shadow-[0_8px_24px_rgba(15,23,42,0.035)]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
                    <Check size={11} strokeWidth={2.6} />
                  </span>

                  <span className="text-[10.5px] font-bold leading-4 text-[#4B5568]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-extrabold text-[#4F46E5]">
                Product modules
              </p>

              <h2 className="mt-2.5 max-w-2xl text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-[#111827] sm:text-[2.45rem]">
                Everything inside {product.shortName}.
              </h2>
            </div>

            <p className="max-w-sm text-[12px] font-medium leading-5 text-[#667085]">
              Explore the core modules included in {product.shortName}.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {product.modules.map((module) => {
              const Icon = moduleIcons[module.key] || Layers3;

              return (
                <article
                  key={module.key}
                  className="group overflow-hidden rounded-[1.1rem] border border-[#E7E9F3] bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#CBC7FF] hover:shadow-[0_12px_30px_rgba(79,70,229,0.07)]"
                >
                  <div className="flex h-[118px] items-center justify-center overflow-hidden bg-[#FBFCFF] px-4 py-4 sm:h-[128px] lg:h-[138px]">
                    {module.image ? (
                      <img
                        src={module.image}
                        alt={`${module.name} module`}
                        className="h-[76px] w-[76px] object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-[82px] sm:w-[82px] lg:h-[88px] lg:w-[88px]"
                      />
                    ) : (
                      <div className="flex h-[72px] w-[72px] items-center justify-center rounded-[1rem] border border-[#E5E8F2] bg-white text-[#4F46E5] shadow-[0_8px_22px_rgba(79,70,229,0.07)] sm:h-[78px] sm:w-[78px]">
                        <Icon size={28} />
                      </div>
                    )}
                  </div>

                  <div className="border-t border-[#EEF0F6] px-3 py-3 text-center">
                    <h3 className="text-[12px] font-extrabold tracking-[-0.02em] text-[#111827] sm:text-[12.5px]">
                      {module.name}
                    </h3>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="border-y border-[#EEF0F6] bg-[#FBFCFF] px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-[0.8rem] bg-[#EEF2FF] text-[#4F46E5]">
                <Workflow size={18} />
              </span>
              <h2 className="mt-4 text-[1.85rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-[#111827] sm:text-[2.35rem]">
                {product.automation.title}
              </h2>
              <p className="mt-3 text-[12px] font-medium leading-5 text-[#667085] sm:text-[12.5px]">
                {product.automation.description}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {product.automation.steps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-[1.1rem] border border-[#E7E9F3] bg-white p-[18px]"
                >
                  <span className="text-[10px] font-extrabold text-[#B0B5C3]">
                    0{index + 1}
                  </span>
                  <p className="mt-2.5 text-[12.5px] font-extrabold tracking-[-0.02em] text-[#111827]">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subscription */}
      <section
        id="subscriptions"
        className="px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-extrabold text-[#4F46E5]">
              Pricing options
            </p>
            <h2 className="mt-2.5 text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-[#111827] sm:text-[2.45rem]">
              Choose how you want to use {product.shortName}.
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-[12px] font-medium leading-5 text-[#667085] sm:text-[12.5px]">
              Final pricing depends on implementation scope, users, modules,
              customization and support requirements.
            </p>
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl gap-4 lg:grid-cols-2">
            {product.subscriptions.map((plan) => (
              <article
                key={plan.name}
                className={`relative rounded-[1.35rem] border p-5 ${
                  plan.featured
                    ? "border-[#BDB7FF] bg-[#F8F8FF] shadow-[0_20px_50px_rgba(79,70,229,0.10)]"
                    : "border-[#E6E9F2] bg-white"
                }`}
              >
                {plan.featured && (
                  <span className="absolute right-4 top-4 rounded-full bg-[#4F46E5] px-3 py-1.5 text-[9px] font-extrabold text-white">
                    Recommended
                  </span>
                )}

                <p className="text-[10px] font-extrabold text-[#4F46E5]">
                  {plan.label}
                </p>
                <h3 className="mt-2 pr-24 text-[1.3rem] font-extrabold tracking-[-0.035em] text-[#111827]">
                  {plan.name}
                </h3>

                <div className="mt-5 rounded-[1rem] border border-[#E9EBF3] bg-white p-4">
                  <p className="text-[10px] font-bold text-[#8A90A3]">
                    Pricing
                  </p>
                  <p className="mt-1 text-[1.05rem] font-extrabold tracking-[-0.025em] text-[#111827]">
                    {plan.price}
                  </p>
                </div>

                <p className="mt-4 text-[11px] font-medium leading-5 text-[#667085]">
                  {plan.description}
                </p>

                <div className="mt-5 grid gap-2">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2.5 text-[11px] font-bold text-[#4B5568]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
                        <Check size={12} strokeWidth={2.6} />
                      </span>
                      {feature}
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className={`group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[11.5px] font-extrabold transition ${
                    plan.featured
                      ? "bg-[#4F46E5] text-white hover:bg-[#4338CA]"
                      : "border border-[#DDE1ED] bg-white text-[#111827] hover:border-[#C8C4FF] hover:text-[#4F46E5]"
                  }`}
                >
                  Discuss {plan.name}
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-y border-[#EEF0F6] bg-[#FBFCFF] px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-3">
            {product.benefits.map((benefit, index) => {
              const Icon = [ShieldCheck, Zap, Gauge][index] || ShieldCheck;

              return (
                <div
                  key={benefit.title}
                  className="rounded-[1.2rem] border border-[#E7E9F3] bg-white p-[18px]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-[0.75rem] bg-[#EEF2FF] text-[#4F46E5]">
                    <Icon size={16} />
                  </span>
                  <h3 className="mt-4 text-[0.98rem] font-extrabold tracking-[-0.02em] text-[#111827]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-[10.5px] font-medium leading-5 text-[#7A8295]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other product */}
      {otherProduct && (
        <section className="px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.45rem] border border-[#E7E9F3] bg-white p-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <ProductLogo product={otherProduct} compact />
                <div>
                  <p className="text-[10px] font-extrabold text-[#4F46E5]">
                    Explore another ERP
                  </p>
                  <h2 className="mt-1 text-[1.25rem] font-extrabold tracking-[-0.03em] text-[#111827]">
                    {otherProduct.shortName}
                  </h2>
                  <p className="mt-2 max-w-xl text-[11px] font-medium leading-5 text-[#7A8295]">
                    {otherProduct.hero.description}
                  </p>
                </div>
              </div>

              <Link
                href={`/products/${otherProduct.id}`}
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#4F46E5] px-5 py-3 text-[12px] font-extrabold text-white transition hover:bg-[#4338CA]"
              >
                View {otherProduct.shortName}
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.65rem] bg-[#4F46E5] px-6 py-10 text-center text-white shadow-[0_24px_60px_rgba(79,70,229,0.20)] sm:px-10 sm:py-12">
          <h2 className="mx-auto max-w-2xl text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-[2.4rem]">
            See {product.shortName} with your own business workflow.
          </h2>

          <p className="mx-auto mt-3.5 max-w-xl text-[12px] font-medium leading-5 text-white/72 sm:text-[12.5px]">
            Tell us about your company, modules and process. We can show how the
            product can be aligned with your requirements.
          </p>

          <Link
            href="/contact"
            className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[12px] font-extrabold text-[#111827] transition hover:bg-[#F8F9FF] hover:text-[#4F46E5]"
          >
            Request a Demo
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}
