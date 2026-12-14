"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Product } from "../products/product";

interface Props {
  id: string;
}

const ProductModal = ({ id }: Props) => {
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`https://dummyjson.com/products/${id}`);

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data: Product = await response.json();

        setProduct(data);
      } catch (err) {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return (
    <div
      onClick={() => router.back()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    >
      From Modal
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl p-6 max-w-2xl w-full relative max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={() => router.back()}
          className="absolute top-3 right-4 text-3xl text-gray-500"
        >
          &times;
        </button>

        {loading && <p className="text-center py-10">Loading product...</p>}

        {error && <p className="text-center text-red-500 py-10">{error}</p>}

        {product && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Image
                src={product.thumbnail}
                alt={product.title}
                width={500}
                height={400}
                className="w-full rounded-lg object-cover"
              />
            </div>

            <div className="space-y-3">
              <p className="text-sm text-gray-500 uppercase">
                {product.category}
              </p>

              <h2 className="text-2xl font-bold">{product.title}</h2>

              <p className="text-gray-600">{product.description}</p>

              <p className="text-2xl font-bold">${product.price}</p>

              <p className="text-green-600">
                {product.discountPercentage}% OFF
              </p>

              <p>⭐ Rating: {product.rating}</p>
              <p>Brand: {product.brand}</p>
              <p>Stock: {product.stock}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductModal;
