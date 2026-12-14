import ProductCard from "./components/ProductCard";
import ShopProvider from "./components/Shop";
import ThemeSwitcher from "./components/ThemeSwitcher";
import { products } from "./data/products";

export default function Page() {
  return (
    <ThemeSwitcher>
      <ShopProvider>
        <main className="p-6 pt-24">
          <div className="mx-auto grid max-w-6xl justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </ShopProvider>
    </ThemeSwitcher>
  );
}
