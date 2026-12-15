import Features from "./components/Features";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import SharpCards from "./components/SharpCards";
import ShopProvider from "./components/Shop";
import SiteHeader from "./components/SiteHeader";
import ThemeSwitcher from "./components/ThemeSwitcher";

export default function Page() {
  return (
    <ThemeSwitcher>
      <ShopProvider>
        <SiteHeader />
        {/* md+ e bame theme swatcher bhase, tai bame jayga; mobile e swatcher menu te */}
        <main className="space-y-12 px-4 pb-20 pt-6 md:pl-14 lg:px-6">
          <Hero />
          {/* <Features /> */}
          <ProductGrid />
          <SharpCards />
        </main>
      </ShopProvider>
    </ThemeSwitcher>
  );
}
