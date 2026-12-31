import type { Metadata } from "next";
import { getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";
import { SortBar } from "@/components/sort-bar";
import { EmptyState } from "@/components/empty-state";

export const metadata: Metadata = {
  title: "Shop Women's Clothes in Ogijo",
  description:
    "Affordable women's clothes in Ogijo: dresses, tops, trousers and skirts. Pick up in Oriokuta or get delivery to Itaoluwo, Lukosi and across Nigeria.",
  alternates: { canonical: "/shop" },
};

export default async function ShopAllPage({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string }>;
}) {
  const { sort: sortParam } = await searchParams;
  const sort = sortParam === "price" ? "price" : "newest";
  const products = await getProducts({ sort });

  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
      <h1 className="font-display text-4xl text-espresso sm:text-5xl">All Pieces</h1>
      <p className="mt-2 font-sans text-lg text-espresso/60">
        {products.length} piece{products.length === 1 ? "" : "s"} available
      </p>

      <SortBar basePath="/shop" activeSort={sort} />

      {products.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
