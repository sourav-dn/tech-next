"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AddProductPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Redirect to login if not authenticated
  if (status === "unauthenticated") {
    router.push('/login');
    return null;
  }

  // Show loading state while checking the session
  if (status === "loading") {
    return <p className="text-center mt-10">Loading...</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const productData = {
      name: formData.get('name'),
      description: formData.get('description'),
      price: parseFloat(formData.get('price')),
    };

    // try {
    //   const response = await fetch('/api/products', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(productData),
    //   });

    //   if (!response.ok) {
    //     throw new Error('Failed to add product');
    //   }

    //   alert("Product added successfully!");
    //   e.target.reset();
    // } catch (error) {
    //   console.error("Failed to add product:", error);
    //   alert("Failed to add product. Please try again.");
    // } finally {
    //   setLoading(false);
    // }

    try {
  const response = await fetch('/api/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(productData),
  });

  console.log("Response status:", response.status);
  const resData = await response.json();
  console.log("Response data:", resData);

  if (!response.ok) {
    throw new Error(resData.error || 'Failed to add product');
  }

  alert("Product added successfully!");
  e.target.reset();
} catch (error) {
  console.error("Failed to add product:", error);
  alert("Failed to add product. Please try again.");
} finally {
  setLoading(false);
}
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-100 dark:bg-gray-800">
      <div className="p-8 bg-white dark:bg-gray-900 rounded-lg shadow-md w-full max-w-lg">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Add New Product</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="productName" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Product Name:</label>
            <input id="productName" name="name" type="text" required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Description:</label>
            <textarea id="description" name="description" rows="3" required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"></textarea>
          </div>
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Price:</label>
            <input id="price" name="price" type="number" step="0.01" required className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}