"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const pastelColors = ["bg-blue-50", "bg-green-50", "bg-yellow-50", "bg-pink-50"];

const Product = () => {
  const [products, setProducts] = useState([]);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log("Fetch error:", err));
  }, []);

  if (!products.length) return <p className="text-center mt-10">Loading...</p>;

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">All Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <div
            key={product._id}
            className={`rounded-lg overflow-hidden p-4 flex flex-col items-center justify-center
              ${pastelColors[index % pastelColors.length]} shadow hover:shadow-lg transition-shadow duration-300 cursor-pointer`}
            onClick={() => router.push(`/products/${product._id}`)}
          >
            <Image
              src={product.image || "/placeholder.png"} // fallback if no image
              alt={product.name}
              width={120}
              height={120}
              className="object-contain mb-4"
            />
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-700 font-medium mt-1">${product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Product;
