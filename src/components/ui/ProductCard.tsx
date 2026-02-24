/* eslint-disable @next/next/no-img-element */
import type { ProductConfig } from "@/types";
import { ProductMark } from "@/components/ui/ProductMark";

type ProductCardProps = {
  product: ProductConfig;
  className?: string;
};

function getAspectClass(layout?: string): string {
  switch (layout) {
    case "wide":
      return "aspect-[21/9]";
    case "tall":
      return "aspect-[4/5]";
    default:
      return "aspect-[16/10]";
  }
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const aspectClass = getAspectClass(product.layout);

  return (
    <a
      href="#lead-form"
      aria-label={`Cotizar ${product.title}`}
      className={`group flex flex-col rounded-2xl border border-black/10 bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 !no-underline hover:!no-underline focus:!no-underline ${className}`}
    >
      <div className={`relative w-full ${aspectClass} bg-gray-100 overflow-hidden`}>
        {product.image ? (
          <img
            src={product.image}
            alt={`${product.title} Hunter Douglas`}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-muted-foreground text-sm">{product.title}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      </div>
      <div className="flex flex-col gap-2 p-5">
        <h3 className="font-medium text-foreground text-lg leading-tight">
          {product.title}
          {product.mark && <ProductMark mark={product.mark} />}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {product.description}
        </p>
      </div>
    </a>
  );
}
