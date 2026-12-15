import { products } from "../data/products";
import ProductCard from "./ProductCard";

// Niche alada section: same product card, shudhu kona gula sharp (border-radius nai).
// Onno product dekhate chaile slice(0, 3) bodlao, ba nijer list dao.
const SHARP_ITEMS = products.slice(0, 3);

export default function SharpCards() {
  return (
    <section aria-labelledby="sharp-title" className="mx-auto max-w-6xl">
      <div className="mb-6">
        <h2 id="sharp-title" className="text-2xl font-black tracking-tight text-[var(--title)] md:text-3xl">
          Sharp Corner Cards
        </h2>
        <span aria-hidden className="gloss mt-2 block h-1.5 w-16 bg-[var(--brand)]" />
        <p className="mt-3 text-sm text-[var(--muted)]">Same product card, with square corners instead of rounded ones.</p>
      </div>

      <div className="grid justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-3">
        {SHARP_ITEMS.map((product) => (
          <ProductCard key={product.id} product={product} sharp />
        ))}
      </div>
    </section>
  );
}
