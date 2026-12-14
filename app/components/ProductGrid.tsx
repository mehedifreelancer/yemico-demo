"use client";

import { products } from "../data/products";
import ProductCard from "./ProductCard";
import { useShop } from "./Shop";

// "Our Products" section; header er search diye filter hoy
export default function ProductGrid() {
  const { query, setQuery } = useShop();
  const q = query.trim().toLowerCase();
  const list = q ? products.filter((p) => p.name.toLowerCase().includes(q)) : products;

  return (
    <section id="products" aria-labelledby="products-title" className="mx-auto max-w-6xl scroll-mt-40">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 id="products-title" className="text-2xl font-black tracking-tight text-[var(--title)] md:text-3xl">
            {q ? `Results for “${query.trim()}”` : "Our Products"}
          </h2>
          <span aria-hidden className="gloss mt-2 block h-1.5 w-16 rounded-full bg-[var(--brand)]" />
        </div>
        {q && (
          <button type="button" onClick={() => setQuery("")} className="text-sm font-semibold text-[var(--price)] hover:underline">
            See All Products
          </button>
        )}
      </div>

      {list.length === 0 ? (
        <p className="rounded-3xl bg-[var(--soft)] p-10 text-center text-[var(--muted)]">
          No product matches “{query.trim()}”. Try another name.
        </p>
      ) : (
        <div className="grid justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-3">
          {list.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
