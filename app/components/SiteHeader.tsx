"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { products, type Product } from "../data/products";
import { CartBag, useShop } from "./Shop";
import { ThemeSwatches } from "./ThemeSwitcher";

const NAV = ["Home", "Shop"];
const PHONE = "+880 1321-100800";

// baire click / Esc dile dropdown bondho
function usePopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return { open, setOpen, ref };
}

// ---------- icons ----------

const Svg = ({ children, className = "h-5 w-5" }: { children: ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);
const SearchIcon = () => (
  <Svg>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </Svg>
);
const HeartIcon = () => (
  <Svg className="h-6 w-6">
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />
  </Svg>
);
const HeadsetIcon = () => (
  <Svg className="h-6 w-6">
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4" height="6" rx="1.5" />
    <rect x="17" y="13" width="4" height="6" rx="1.5" />
    <path d="M19 19c0 1.5-2 2.5-5 2.5" />
  </Svg>
);
const MenuIcon = () => (
  <Svg className="h-6 w-6">
    <path d="M4 7h16M4 12h16M4 17h10" />
  </Svg>
);
const GridIcon = () => (
  <Svg>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </Svg>
);

// ---------- shared bits ----------

function ProductRow({ product, onPick }: { product: Product; onPick: () => void }) {
  return (
    <button
      type="button"
      onClick={onPick}
      className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition hover:bg-[var(--soft)]"
    >
      <span
        className="orb h-7 w-7 shrink-0"
        style={{ ["--orb" as string]: product.tint ?? "#7fae4f" }}
        aria-hidden
      />
      <span className="flex-1 text-sm font-semibold text-[var(--text)]">{product.name}</span>
      <span className="text-xs font-bold text-[var(--price)]">{product.price} TK</span>
    </button>
  );
}

const panel =
  "modal-in absolute z-10 mt-2 rounded-3xl bg-[image:var(--frame)] p-[2px] shadow-2xl";

function SearchBox({ onDone, autoFocus }: { onDone?: () => void; autoFocus?: boolean }) {
  const { query, setQuery } = useShop();
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        document.getElementById("products")?.scrollIntoView();
        onDone?.();
      }}
      className="flex w-full items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--control)] p-1.5 pl-4 shadow-[inset_0_2px_6px_rgb(0_0_0/0.06)] focus-within:ring-2 focus-within:ring-[var(--brand)]"
    >
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search fresh product…"
        aria-label="Search products"
        autoFocus={autoFocus}
        className="min-w-0 flex-1 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
      />
      <button
        type="submit"
        aria-label="Search"
        className="gloss grid h-10 w-12 shrink-0 place-items-center rounded-xl bg-[var(--brand)] text-[var(--brand-text)]"
      >
        <SearchIcon />
      </button>
    </form>
  );
}

function Wishlist() {
  const { liked, open } = useShop();
  const { open: isOpen, setOpen, ref: popRef } = usePopover();
  const list = products.filter((p) => liked.includes(p.id));
  return (
    <div ref={popRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={isOpen}
        aria-label={`Wishlist, ${liked.length} items`}
        className="relative grid h-12 w-12 place-items-center rounded-2xl text-[var(--title)] transition hover:bg-[var(--soft)]"
      >
        <HeartIcon />
        {liked.length > 0 && (
          <span
            key={liked.length}
            className="badge-pop absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--brand)] px-1 text-[11px] font-bold text-[var(--brand-text)] shadow"
          >
            {liked.length}
          </span>
        )}
      </button>
      {isOpen && (
        <div className={`${panel} right-0 w-72`}>
          <div className="rounded-[1.4rem] bg-[image:var(--card)] p-3">
            <p className="px-2 pb-2 font-bold text-[var(--title)]">Wishlist</p>
            {list.length === 0 ? (
              <p className="px-2 py-5 text-center text-sm text-[var(--muted)]">
                Tap ♡ on a product to save it here.
              </p>
            ) : (
              list.map((p) => (
                <ProductRow
                  key={p.id}
                  product={p}
                  onPick={() => {
                    setOpen(false);
                    open(p);
                  }}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Categories() {
  const { open } = useShop();
  const { open: isOpen, setOpen, ref: popRef } = usePopover();
  return (
    <div ref={popRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={isOpen}
        className="gloss flex h-12 w-60 items-center justify-between rounded-t-2xl bg-[var(--brand)] px-5 text-sm font-bold uppercase tracking-wide text-[var(--brand-text)]"
      >
        Categories
        <GridIcon />
      </button>
      {isOpen && (
        <div className={`${panel} left-0 mt-0 w-72 rounded-tl-none`}>
          <div className="max-h-[60vh] overflow-y-auto rounded-[1.4rem] rounded-tl-none bg-[image:var(--card)] p-2">
            <p className="px-2.5 pb-1 pt-1 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              Fresh &amp; organic
            </p>
            {products.map((p) => (
              <ProductRow
                key={p.id}
                product={p}
                onPick={() => {
                  setOpen(false);
                  open(p);
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  const { open } = useShop();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="overlay-in fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm md:hidden" onClick={onClose}>
      <nav
        aria-label="Mobile"
        onClick={(e) => e.stopPropagation()}
        className="drawer-in absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col gap-4 overflow-y-auto *:shrink-0 bg-[image:var(--card)] p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <span className="logo-3d text-3xl font-black tracking-tight">YEMICO</span>
          <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full bg-[var(--soft)] text-2xl text-[var(--title)]">
            ×
          </button>
        </div>
        <SearchBox onDone={onClose} />
        <div className="swatch-ripple relative flex items-center justify-between rounded-2xl border-2 border-[var(--line)] bg-[var(--control)] px-4 py-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Theme</span>
          <span className="flex gap-3">
            <ThemeSwatches row />
          </span>
        </div>
        <ul className="overflow-hidden rounded-2xl bg-[image:var(--nav)] text-[var(--nav-text)]">
          {NAV.map((label) => (
            <li key={label} className="border-b border-white/10 last:border-0">
              <a href={label === "Shop" ? "#products" : "#top"} onClick={onClose} className="block px-4 py-3 text-sm font-semibold uppercase tracking-wide">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div>
          <p className="px-1 pb-1 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Categories</p>
          {products.map((p) => (
            <ProductRow
              key={p.id}
              product={p}
              onPick={() => {
                onClose();
                open(p);
              }}
            />
          ))}
        </div>
        <a href={`tel:${PHONE.replace(/[\s-]/g, "")}`} className="mt-auto flex items-center gap-3 rounded-2xl bg-[var(--soft)] p-3 text-[var(--title)]">
          <HeadsetIcon />
          <span className="text-sm">
            <span className="block text-xs text-[var(--muted)]">Free Support</span>
            <b>{PHONE}</b>
          </span>
        </a>
      </nav>
    </div>
  );
}

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* chhoto top bar (scroll e chole jay) */}
      <div className="hidden border-b border-[var(--line)] bg-[var(--control)] text-xs text-[var(--muted)] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5">
          <label className="flex items-center gap-1.5">
            <span aria-hidden>🌐</span>
            <select aria-label="Language" className="cursor-pointer bg-transparent outline-none">
              <option>English</option>
              <option>বাংলা</option>
            </select>
          </label>
          <nav aria-label="Account" className="flex gap-5">
            {["My account", "Cart", "Wishlist", "Checkout"].map((l) => (
              <a key={l} href="#top" className="transition hover:text-[var(--title)]">
                {l}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <header className="sticky top-0 z-50">
        {/* kacher (glass) background alada layer e, jate bag er fixed animation thik thake */}
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 border-b border-white/40 bg-[var(--glass)] backdrop-blur-xl transition-shadow ${
            scrolled ? "shadow-[0_12px_30px_-18px_rgb(0_0_0/0.45)]" : ""
          }`}
        />

        <div className={`relative z-20 mx-auto flex max-w-7xl items-center gap-3 px-4 transition-[padding] md:gap-6 md:px-6 ${scrolled ? "py-2" : "py-3 md:py-4"}`}>
          <a href="#top" className="shrink-0 leading-none" aria-label="Yemico home">
            <span className="logo-3d block text-3xl font-black tracking-tight md:text-[2.6rem]">YEMICO</span>
            <span className="hidden pl-0.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--muted)] lg:block">
              Safe organic food
            </span>
          </a>

          <a href={`tel:${PHONE.replace(/[\s-]/g, "")}`} className="hidden shrink-0 items-center gap-3 xl:flex">
            <span className="gloss grid h-11 w-11 place-items-center rounded-full bg-[var(--soft)] text-[var(--title)]">
              <HeadsetIcon />
            </span>
            <span className="text-xs leading-tight text-[var(--muted)]">
              Call us
              <b className="block text-sm text-[var(--title)]">Free Support {PHONE}</b>
            </span>
          </a>

          <div className="hidden flex-1 md:block">
            <SearchBox />
          </div>

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Wishlist />
            <CartBag />
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              className="gloss ml-1 grid h-11 w-11 place-items-center rounded-xl bg-[image:var(--nav)] text-[var(--nav-text)] md:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {/* glossy nav bar */}
        <nav aria-label="Main" className="relative z-10 hidden bg-[image:var(--nav)] text-[var(--nav-text)] shadow-[inset_0_1px_0_rgb(255_255_255/0.25),inset_0_-1px_0_rgb(0_0_0/0.2)] md:block">
          <div className="mx-auto flex max-w-7xl items-end gap-6 px-6 pt-1.5">
            <Categories />
            <ul className="flex flex-1 items-center gap-1 pb-1.5">
              {NAV.map((label, i) => (
                <li key={label}>
                  <a
                    href={label === "Shop" ? "#products" : "#top"}
                    aria-current={i === 0 ? "page" : undefined}
                    className="relative block rounded-xl px-3.5 py-2 text-[13px] font-bold uppercase tracking-wide transition hover:bg-white/15 aria-[current=page]:bg-white/15 aria-[current=page]:shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <span className="gloss mb-2 hidden items-center gap-1.5 rounded-full bg-[var(--brand)] px-3.5 py-1.5 text-xs font-bold text-[var(--brand-text)] lg:flex">
              <span aria-hidden>🔥</span> -20% Off This Week
            </span>
          </div>
        </nav>
      </header>

      {drawer && <MobileDrawer onClose={() => setDrawer(false)} />}
    </>
  );
}
