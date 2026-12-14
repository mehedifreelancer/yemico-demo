// sob .glb file ei folder e thakbe (public/ er vitore)
export const MODEL_DIR = "/assets/product-3d-models";

export type Certifier = "farmer" | "doctor";

export type Product = {
  id: number;
  name: string;
  price: number; // TK per KG
  file: string; // jemon "royal_gala_apples.glb"
  minOrder: string;
  location: string;
  listedAt: string; // "2024-06-03 13:58:32"
  certifiedBy: Certifier; // card er upore bame avatar
  rating: number; // 1-5
  organic: boolean;
  description: string;
  tint?: string; // 3D view er pichoner halka abha
  unit?: string; // "KG" (default), "pcs", "pair" ...
  spin?: Spin; // thakle GLB er bodole ashol chobi diye 360 spin
};

// Ashol chobi (photo) diye 360 spin: product ke ghuriye tola N ta chobi.
export type Spin = {
  pattern: string; // chobir URL, {i} = 1, 2, 3 ...
  total: number; // folder e mot koto ta chobi
  use?: number; // koto ta dekhabo (beshi hole shoman bhage bachhai), default 36
  cover?: boolean; // chobir nijer background (sky/studio) thakle pura jayga bhorbe
  zoom?: number; // chobite faka jayga beshi hole ektu boro kore dekhao (1 = jemon ache)
};

// spin er jonno chobir URL list (beshi chobi thakle shoman bhabe bachhai kore)
export function spinFrames({ pattern, total, use = 36 }: Spin) {
  const n = Math.min(total, use);
  return Array.from({ length: n }, (_, k) =>
    pattern.replace("{i}", String(Math.floor((k * total) / n) + 1)),
  );
}

const common = { minOrder: "1 KG", location: "Dhaka", organic: true };

// notun product = ekta notun line + folder e .glb file
export const products: Product[] = [
  {
    ...common,
    id: 4,
    name: "Kabosu",
    price: 80,
    file: "green_limes.glb",
    tint: "#1ee80c",
    listedAt: "2024-06-03 11:20:15",
    certifiedBy: "doctor",
    rating: 4,
    description:
      "Fragrant green citrus with a bright, sharp juice. A squeeze lifts fish, soups and drinks.",
  },
  {
    ...common,
    id: 3,
    name: "Yumberry",
    price: 180,
    file: "bayberry.glb",
    tint: "#e61b00",
    listedAt: "2024-06-03 13:58:32",
    certifiedBy: "farmer",
    rating: 4,
    description:
      "Juicy, sweet-tart bayberries straight from the hill orchards. Best enjoyed fresh or in juice.",
  },
  {
    ...common,
    id: 5,
    name: "Mango",
    price: 140,
    file: "twin_mangoes.glb",
    tint: "#cbe80c",
    listedAt: "2024-06-02 18:04:51",
    certifiedBy: "farmer",
    rating: 5,
    description:
      "Tree-ripened mangoes with fiberless golden flesh and a rich, floral sweetness.",
  },

  {
    ...common,
    id: 2,
    name: "Apple",
    price: 320,
    file: "apples.glb",
    tint: "#e84e0c",
    listedAt: "2024-06-04 16:55:40",
    certifiedBy: "farmer",
    rating: 5,
    description:
      "Crisp red apples with a glossy skin and honeyed crunch. Great for snacking, salads and baking.",
  },

  {
    ...common,
    id: 6,
    name: "Grapes",
    price: 260,
    file: "grapes.glb",
    tint: "#52e80cff",
    listedAt: "2024-06-02 10:33:27",
    certifiedBy: "doctor",
    rating: 4,
    description:
      "Seedless purple grapes, firm and juicy. Washed and packed in breathable boxes.",
  },
  {
    ...common,
    id: 7,
    name: "Green Chilli",
    price: 120,
    file: "green_chilies.glb",
    tint: "#0ce81b",
    listedAt: "2024-06-01 08:47:02",
    certifiedBy: "farmer",
    rating: 3,
    description:
      "Fresh, glossy green chillies with a clean, lively heat for everyday cooking.",
  },
  {
    ...common,
    id: 8,
    name: "Dates",
    price: 650,
    file: "dates_bowl.glb",
    tint: "#8a5a2b",
    listedAt: "2024-05-31 15:16:44",
    certifiedBy: "doctor",
    rating: 5,
    description:
      "Soft, caramel-sweet dates. A natural energy boost, rich in fibre and minerals.",
  },
  {
    ...common,
    id: 9,
    name: "Orange",
    price: 220,
    file: "oranges.glb",
    tint: "#e8cb0c",
    listedAt: "2024-05-30 12:05:19",
    certifiedBy: "farmer",
    rating: 4,
    description:
      "Sun-ripened oranges, easy to peel and bursting with vitamin C.",
  },

  {
    ...common,
    id: 11,
    name: "Watercress",
    price: 20,
    file: "watercress_bunch.glb",
    tint: "#0ce868",
    listedAt: "2024-05-29 07:58:36",
    certifiedBy: "doctor",
    rating: 3,
    description:
      "Peppery, tender watercress bunches, harvested at dawn from clean spring beds.",
  },
];

// ---------- Real Photo tab: ashol chobi diye spin kora product ----------
// Chobi: Scaleflex (Cloudimage 360 View) er public demo set; ?w=640 e choto kore ana.
// Nijer product er jonno: turntable e 24-36 ta chobi tule pattern bodlao.
const DEMO = "https://scaleflex.cloudimg.io/v7/demo";
const gadget = { minOrder: "1 pcs", location: "Dhaka", organic: false, unit: "pcs", file: "" };

export const spinProducts: Product[] = [
  {
    ...gadget,
    id: 101,
    name: "Running Sneaker",
    price: 4500,
    minOrder: "1 pair",
    unit: "pair",
    tint: "#84cc16",
    listedAt: "2024-06-05 10:30:00",
    certifiedBy: "farmer",
    rating: 4,
    description: "Lightweight running sneaker with a cushioned sole. Every angle here is a real studio photo.",
    spin: { pattern: `${DEMO}/360-nike/nike-{i}.jpg?w=640`, total: 35 },
  },
  {
    ...gadget,
    id: 102,
    name: "Wireless Earbuds",
    price: 2800,
    tint: "#38bdf8",
    listedAt: "2024-06-05 09:05:12",
    certifiedBy: "doctor",
    rating: 5,
    description: "True wireless earbuds with charging case. Spin it to see the case from every side.",
    spin: { pattern: `${DEMO}/earbuds/{i}.jpg?w=640`, total: 233 },
  },
  {
    ...gadget,
    id: 103,
    name: "Smartphone",
    price: 32000,
    tint: "#a855f7",
    listedAt: "2024-06-04 18:40:27",
    certifiedBy: "farmer",
    rating: 4,
    description: "Slim smartphone with a curved display. Photographed on a turntable for a true-to-life look.",
    spin: { pattern: `${DEMO}/vivo-mobile/product-{i}.jpg?w=640`, total: 60 },
  },
  {
    ...gadget,
    id: 104,
    name: "Motorcycle",
    price: 285000,
    tint: "#ef4444",
    listedAt: "2024-06-04 12:15:09",
    certifiedBy: "doctor",
    rating: 4,
    description: "Classic-style motorcycle. 16 real photos, so it turns in bigger steps.",
    spin: { pattern: `${DEMO}/jawa-motorcycle/{i}.jpg?w=640`, total: 16, zoom: 1.6 },
  },
  {
    ...gadget,
    id: 105,
    name: "City SUV",
    price: 4200000,
    tint: "#64748b",
    listedAt: "2024-06-03 16:22:51",
    certifiedBy: "farmer",
    rating: 5,
    description: "Compact SUV shot in a white studio, 24 angles around the car.",
    spin: { pattern: `${DEMO}/geely-car/Okavango-3-{i}.jpg?w=640`, total: 24, zoom: 1.35 },
  },
  {
    ...gadget,
    id: 106,
    name: "Hatchback Car",
    price: 2650000,
    tint: "#0f172a",
    listedAt: "2024-06-02 11:48:33",
    certifiedBy: "doctor",
    rating: 4,
    description: "Hatchback photographed in a dark studio. The photo keeps its own background.",
    spin: { pattern: `${DEMO}/360-car/iris-{i}.jpeg?w=640`, total: 36, cover: true },
  },
];

// header search / wishlist er jonno sob product ek sathe
export const allProducts = [...products, ...spinProducts];
