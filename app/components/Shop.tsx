"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "../data/products";
import ProductQuickView from "./ProductQuickView";

type CartItem = { product: Product; qty: number };

// kothay theke udbe (card/modal er 3D stage) + oi muhurter screenshot
export type FlySource = { rect: DOMRect; image?: string };

type Shop = {
  items: CartItem[];
  add: (product: Product, qty: number, from?: FlySource) => void;
  remove: (id: number) => void;
  open: (product: Product) => void;
  close: () => void;
};

const ShopContext = createContext<Shop | null>(null);

export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("useShop must be used inside <ShopProvider>");
  return shop;
}

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// product er choto "ghost" ta curve path e bag er dike ure jay
function flyToBag(product: Product, qty: number, from: FlySource, bag: HTMLElement) {
  const size = 88;
  const start = {
    x: from.rect.left + from.rect.width / 2 - size / 2,
    y: from.rect.top + from.rect.height / 2 - size / 2,
  };
  const end = bag.getBoundingClientRect();
  const dx = end.left + end.width / 2 - (start.x + size / 2);
  const dy = end.top + end.height / 2 - (start.y + size / 2);

  // outer = X axis, inner = Y axis; alada easing dile path ta arc hoy
  const outer = document.createElement("div");
  outer.className = "pointer-events-none fixed z-[70]";
  outer.style.cssText = `left:${start.x}px;top:${start.y}px;width:${size}px;height:${size}px`;
  const inner = document.createElement("div");
  inner.className =
    "relative grid h-full w-full place-items-center rounded-full border-2 border-white bg-[image:var(--card)] shadow-2xl";
  if (from.image) {
    const img = document.createElement("img");
    img.src = from.image;
    img.alt = "";
    img.className = "h-[115%] w-[115%] max-w-none object-contain";
    inner.append(img);
  } else {
    inner.style.background = `radial-gradient(circle, ${product.tint ?? "#7fae4f"}, #0f7448)`;
    inner.textContent = product.name[0];
    inner.classList.add("text-3xl", "font-bold", "text-white");
  }
  const tag = document.createElement("span");
  tag.textContent = `+${qty}`;
  tag.className =
    "absolute -right-1 -top-1 rounded-full bg-[var(--price)] px-2 py-0.5 text-xs font-bold text-white shadow";
  inner.append(tag);
  outer.append(inner);
  // bag er pashe rakhi jate theme er CSS variable gulo pay
  (bag.parentElement ?? document.body).append(outer);

  const duration = 900;
  outer.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)` }], {
    duration,
    easing: "cubic-bezier(.45,0,.75,.6)",
    fill: "forwards",
  });
  const flight = inner.animate(
    [
      { transform: "translateY(0) scale(.6)", opacity: 0 },
      { transform: "translateY(-14px) scale(1.12)", opacity: 1, offset: 0.14 },
      { transform: `translateY(${dy * 0.55}px) scale(.75)`, opacity: 1, offset: 0.6 },
      { transform: `translateY(${dy}px) scale(.18)`, opacity: 0.4 },
    ],
    { duration, easing: "cubic-bezier(.25,.6,.4,1)", fill: "forwards" },
  );
  return flight.finished.finally(() => outer.remove());
}

export default function ShopProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [active, setActive] = useState<Product | null>(null);
  const bagRef = useRef<HTMLButtonElement>(null);

  const put = useCallback((product: Product, qty: number) => {
    setItems((list) => {
      const found = list.find((i) => i.product.id === product.id);
      return found
        ? list.map((i) => (i === found ? { ...i, qty: i.qty + qty } : i))
        : [...list, { product, qty }];
    });
  }, []);

  const add = useCallback(
    (product: Product, qty: number, from?: FlySource) => {
      const bag = bagRef.current;
      if (!from || !bag || prefersReducedMotion()) {
        put(product, qty);
        return;
      }
      // bag e pouchanor por count bare + bag ta lafay
      flyToBag(product, qty, from, bag).then(() => {
        put(product, qty);
        bag.animate(
          [
            { transform: "scale(1) rotate(0)" },
            { transform: "scale(1.22) rotate(-8deg)" },
            { transform: "scale(.94) rotate(4deg)" },
            { transform: "scale(1) rotate(0)" },
          ],
          { duration: 480, easing: "ease-out" },
        );
      });
    },
    [put],
  );

  const remove = useCallback(
    (id: number) => setItems((list) => list.filter((i) => i.product.id !== id)),
    [],
  );
  const close = useCallback(() => setActive(null), []);

  const shop = useMemo<Shop>(
    () => ({ items, add, remove, open: setActive, close }),
    [items, add, remove, close],
  );

  return (
    <ShopContext.Provider value={shop}>
      {children}
      <CartBag bagRef={bagRef} />
      {active && <ProductQuickView key={active.id} product={active} />}
    </ShopContext.Provider>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 8h14l-1.2 11.1A2 2 0 0 1 15.8 21H8.2a2 2 0 0 1-2-1.9L5 8Z" />
      <path d="M9 10V7a3 3 0 0 1 6 0v3" />
    </svg>
  );
}

function CartBag({ bagRef }: { bagRef: React.RefObject<HTMLButtonElement | null> }) {
  const { items, remove } = useShop();
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.product.price, 0);

  // baire click / Esc dile panel bondho
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!panel.current?.parentElement?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="fixed right-4 top-4 z-50">
      <button
        ref={bagRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={`Shopping bag, ${count} KG`}
        className="relative grid h-14 w-14 place-items-center rounded-2xl bg-[image:var(--btn)] text-[var(--btn-text)] shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--title)]"
      >
        <BagIcon />
        {count > 0 && (
          <span
            key={count}
            className="badge-pop absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full border-2 border-white bg-rose-500 px-1 text-xs font-bold text-white"
          >
            {count}
          </span>
        )}
      </button>

      {open && (
        <div
          ref={panel}
          className="modal-in absolute right-0 mt-3 w-80 rounded-3xl bg-[image:var(--frame)] p-[2px] shadow-2xl"
        >
          <div className="rounded-[1.4rem] bg-[image:var(--card)] p-4 text-[var(--text)]">
            <p className="mb-3 font-bold text-[var(--title)]">Your bag</p>
            {items.length === 0 ? (
              <p className="py-6 text-center text-sm text-[var(--muted)]">
                Bag is empty. Add something fresh!
              </p>
            ) : (
              <>
                <ul className="max-h-72 space-y-2 overflow-y-auto">
                  {items.map(({ product, qty }) => (
                    <li key={product.id} className="flex items-center gap-3 rounded-2xl bg-[var(--soft)] p-2">
                      <span
                        className="h-9 w-9 shrink-0 rounded-full"
                        style={{ background: `radial-gradient(circle at 35% 35%, #fff8, ${product.tint ?? "#7fae4f"})` }}
                        aria-hidden
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{product.name}</span>
                        <span className="text-xs text-[var(--muted)]">
                          {qty} KG × {product.price} TK
                        </span>
                      </span>
                      <span className="text-sm font-bold text-[var(--price)]">{qty * product.price} TK</span>
                      <button
                        type="button"
                        onClick={() => remove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="grid h-7 w-7 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--control)] hover:text-rose-500"
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-3">
                  <span className="text-sm text-[var(--muted)]">Total</span>
                  <span className="text-lg font-bold text-[var(--price)]">{total} TK</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
