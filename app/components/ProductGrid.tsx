"use client";

import { useState, type ReactNode } from "react";
import { products, spinProducts, type Product } from "../data/products";
import ProductCard from "./ProductCard";
import { useShop } from "./Shop";

// Ek-i product card, duita upay e dekhano (interview task: "duibhabe kora jay"):
const TABS: {
  id: string;
  label: string;
  note: string;
  icon: ReactNode;
  items: Product[];
}[] = [
  {
    id: "model",
    label: "3D Model",
    note: "Interactive model . Drag in any direction, zoom in the quick view.",
    items: products,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
      </svg>
    ),
  },
  {
    id: "photo",
    label: "Real Photo",
    note: "Real photographs taken around the product, spun frame by frame.",
    items: spinProducts,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <circle cx="12" cy="13" r="3.5" />
      </svg>
    ),
  },
];

const matches = (p: Product, q: string) => p.name.toLowerCase().includes(q);

// "Our Products" section; header er search active tab e filter kore
export default function ProductGrid() {
  const { query, setQuery } = useShop();
  const [tabId, setTabId] = useState(TABS[0].id);
  const q = query.trim().toLowerCase();
  const tab = TABS.find((t) => t.id === tabId)!;
  const list = q ? tab.items.filter((p) => matches(p, q)) : tab.items;
  const other = TABS.find((t) => t.id !== tabId)!;
  const otherHits = q ? other.items.filter((p) => matches(p, q)).length : 0;

  // tab e baam/daan arrow key diye ghora
  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next =
      TABS[
        (TABS.indexOf(tab) + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) %
          TABS.length
      ];
    setTabId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="mx-auto max-w-6xl scroll-mt-40"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div>
            <h2
              id="products-title"
              className="text-2xl font-black tracking-tight text-[var(--title)] md:text-3xl"
            >
              {q ? `Results for “${query.trim()}”` : "Our Products"}
            </h2>
            <span
              aria-hidden
              className="gloss mt-2 block h-1.5 w-16 rounded-full bg-[var(--brand)]"
            />
          </div>

          <div
            role="tablist"
            aria-label="How products are shown"
            onKeyDown={onTabKey}
            className="flex rounded-2xl border border-[var(--line)] bg-[var(--control)] p-1 shadow-[inset_0_2px_6px_rgb(0_0_0/0.06)]"
          >
            {TABS.map((t) => {
              const active = t.id === tabId;
              return (
                <button
                  key={t.id}
                  id={`tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="products-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setTabId(t.id)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
                    active
                      ? "gloss bg-[image:var(--btn)] text-[var(--btn-text)]"
                      : "text-[var(--muted)] hover:bg-[var(--soft)] hover:text-[var(--title)]"
                  }`}
                >
                  {t.icon}
                  {t.label}
                  <span
                    className={`rounded-full px-1.5 text-[11px] tabular-nums ${
                      active ? "bg-white/25" : "bg-[var(--soft)]"
                    }`}
                  >
                    {t.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {q && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="text-sm font-semibold text-[var(--price)] hover:underline"
          >
            See All Products
          </button>
        )}
      </div>

      <p
        key={tab.id}
        className="rise-in -mt-2 mb-6 text-sm text-[var(--muted)]"
      >
        {tab.note}
      </p>

      <div
        id="products-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab.id}`}
      >
        {list.length === 0 ? (
          <div className="rounded-3xl bg-[var(--soft)] p-10 text-center text-[var(--muted)]">
            <p>
              No product in {tab.label} matches “{query.trim()}”.
            </p>
            {otherHits > 0 && (
              <button
                type="button"
                onClick={() => setTabId(other.id)}
                className="mt-3 font-semibold text-[var(--price)] hover:underline"
              >
                {otherHits} found in {other.label} →
              </button>
            )}
          </div>
        ) : (
          <div
            key={tab.id}
            className="grid justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {list.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
