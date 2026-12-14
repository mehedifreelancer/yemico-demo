import ProductCard, { type Product } from "./components/ProductCard";
import ThemeSwitcher from "./components/ThemeSwitcher";

const common = { minOrder: "1 KG", location: "Dhaka", date: "2024-06-03" };

// notun product = ekta notun line + folder e .glb file
const products: Product[] = [
  {
    ...common,
    id: 2,
    name: "Yumberry",
    price: 180,
    file: "bayberry.glb",
    tint: "#e61b00",
  },
  {
    ...common,
    id: 2,
    name: "Kabosu",
    price: 80,
    file: "green_limes.glb",
    tint: "#1ee80c",
  },

  {
    ...common,
    id: 2,
    name: "Pumpkin",
    price: 80,
    file: "twin_mangoes.glb",
    tint: "#cbe80c",
  },

  {
    ...common,
    id: 2,
    name: "Apple",
    price: 120,
    file: "apples.glb",
    tint: "#e84e0c",
  },
  {
    ...common,
    id: 2,
    name: "Apple",
    price: 120,
    file: "grapes.glb",
    tint: "#900ce8",
  },
  {
    ...common,
    id: 2,
    name: "Green Chilli",
    price: 120,
    file: "green_chilies.glb",
    tint: "#0ce81b",
  },
  {
    ...common,
    id: 2,
    name: "Apple",
    price: 120,
    file: "dates_bowl.glb",
    tint: "#422203",
  },
  {
    ...common,
    id: 2,
    name: "Apple",
    price: 120,
    file: "oranges.glb",
    tint: "#e8cb0c",
  },
  {
    ...common,
    id: 2,
    name: "Watercress",
    price: 20,
    file: "watercress_bunch.glb",
    tint: "#0ce868",
  },
];

export default function Page() {
  return (
    <ThemeSwitcher>
      <main className="p-6">
        <div className="mx-auto grid max-w-6xl justify-items-center gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </ThemeSwitcher>
  );
}
