export const instant = false;

import Image from "next/image";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  category: string;
  brand: string;
  thumbnail: string;
  images: string[];
}

export function sum(a: number, b: number) {
  return a + b;
}
const ProductsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const response = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Product not found");
  }

  const product: Product = await response.json();

  return (
    <div className="container mx-auto p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div>
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={600}
            height={500}
            className="w-full rounded-xl object-cover"
          />
        </div>

        {/* Product Information */}
        <div className="space-y-4">
          <p className="text-sm text-gray-500 uppercase">{product.category}</p>

          <h1 className="text-3xl font-bold">{product.title}</h1>

          <p className="text-gray-600">{product.description}</p>

          <div className="flex gap-3 items-center">
            <span className="text-2xl font-bold">${product.price}</span>

            <span className="text-green-600">
              {product.discountPercentage}% OFF
            </span>
          </div>

          <p>⭐ Rating: {product.rating}</p>

          <p>Brand: {product.brand}</p>

          <p>Stock: {product.stock}</p>

          <button className="bg-black text-white px-6 py-3 rounded-lg">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
