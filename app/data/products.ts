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
};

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
