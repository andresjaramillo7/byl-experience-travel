import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ProductCard } from "@/components/ui/ProductCard";
import { FeaturedProductShowcase } from "./FeaturedProductShowcase";
import type { ProductConfig } from "@/types";

const BENTO_SPANS: Record<string, string> = {
  PowerView: "col-span-12 md:col-span-6 lg:col-span-7",
  Toldos: "col-span-12 md:col-span-6 lg:col-span-5",
  Twinline: "col-span-12 md:col-span-6 lg:col-span-4",
  Silhouette: "col-span-12 md:col-span-6 lg:col-span-4",
  Nantucket: "col-span-12 md:col-span-6 lg:col-span-4",
  Luminette: "col-span-12 md:col-span-6 lg:col-span-6",
  Pirouette: "col-span-12 md:col-span-6 lg:col-span-6",
};

export function ProductsSection() {
  const { products } = siteConfig;

  if (!products) return null;

  const allProducts = products.products as ProductConfig[];
  const featuredProducts = allProducts.slice(0, 3);
  const bentoProducts = allProducts.slice(3);
  const showcaseConfig = products.showcase;

  return (
    <SectionWrapper id="productos">
      <Container>
        <div className="flex flex-col gap-12">
          <div className="flex flex-col items-center gap-4 text-center">
            <h2 className="text-2xl font-semibold text-foreground lg:text-3xl">
              {products.title}
            </h2>
            <p className="text-muted-foreground max-w-xl">{products.description}</p>
          </div>

          <div className="flex flex-col gap-8">
            <FeaturedProductShowcase
              products={featuredProducts}
              showcaseConfig={showcaseConfig}
            />

            <div className="grid grid-cols-12 gap-4 lg:grid-flow-dense">
              {bentoProducts.map((product) => (
                <div
                  key={product.title}
                  className={BENTO_SPANS[product.title] || "col-span-12 md:col-span-6 lg:col-span-4"}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
