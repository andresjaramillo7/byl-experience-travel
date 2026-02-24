/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect, useCallback } from "react";
import type { ProductConfig } from "@/types";
import { ProductMark } from "@/components/ui/ProductMark";

type ShowcaseConfig = {
  autoRotate?: boolean;
  intervalMs?: number;
  pauseOnHover?: boolean;
};

type FeaturedProductShowcaseProps = {
  products: ProductConfig[];
  showcaseConfig?: ShowcaseConfig;
};

export function FeaturedProductShowcase({ products, showcaseConfig }: FeaturedProductShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeProduct = products[activeIndex];

  const autoRotate = showcaseConfig?.autoRotate ?? false;
  const intervalMs = showcaseConfig?.intervalMs ?? 5000;
  const pauseOnHover = showcaseConfig?.pauseOnHover ?? true;

  const shouldAutoRotate = autoRotate && !isPaused;

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % products.length);
  }, [products.length]);

  useEffect(() => {
    if (!shouldAutoRotate) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const timer = setInterval(handleNext, intervalMs);
    return () => clearInterval(timer);
  }, [shouldAutoRotate, intervalMs, handleNext]);

  return (
    <a
      href="#lead-form"
      aria-label={`Cotizar ${activeProduct.title}`}
      className="group relative block rounded-2xl border border-black/10 bg-white overflow-hidden transition-all duration-200 hover:shadow-xl hover:border-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 !no-underline hover:!no-underline focus:!no-underline"
      onMouseEnter={() => pauseOnHover && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && setIsPaused(false)}
    >
      <div className="grid lg:grid-cols-2 min-h-[400px]">
        <div className="relative aspect-video lg:aspect-auto lg:min-h-[400px] bg-gray-100 overflow-hidden">
          {products.map((product, index) => (
            <div
              key={product.title}
              className={`absolute inset-0 transition-opacity duration-500 ${index === activeIndex ? "opacity-100" : "opacity-0"
                }`}
            >
              {product.image ? (
                product.title === "PowerView" ? (
                  <div className="absolute inset-0 bg-gray-100 p-10 sm:p-12 lg:p-14">
                    <img
                      src={product.image}
                      alt={`${product.title} Hunter Douglas`}
                      className="w-full h-full object-contain"
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "auto"}
                      decoding="async"
                    />
                  </div>
                ) : (
                  <img
                    src={product.image}
                    alt={`${product.title} Hunter Douglas`}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding="async"
                  />
                )
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                  <span className="text-muted-foreground">{product.title}</span>
                </div>
              )}
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent lg:from-transparent to-black/10" />
        </div>

        <div className="relative p-6 sm:p-8 flex flex-col justify-center">
          <div className="flex flex-wrap gap-2 mb-6">
            {products.map((product, index) => (
              <button
                key={product.title}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveIndex(index);
                }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 ${index === activeIndex
                  ? "bg-black text-white"
                  : "bg-gray-100 text-muted-foreground hover:bg-gray-200"
                  }`}
              >
                {product.title}
                {product.mark && <ProductMark mark={product.mark} />}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl sm:text-3xl font-semibold text-foreground">
              {activeProduct.title}
              {activeProduct.mark && <ProductMark mark={activeProduct.mark} />}
            </h3>
            <p className="text-muted-foreground text-base">
              {activeProduct.description}
            </p>
          </div>

          <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-black">
              Solicitar información
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}
