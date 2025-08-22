import Link from 'next/link';
import Image from 'next/image';

const mockProducts = [
  { id: '1', name: 'Laptop', description: 'A powerful laptop for all your computing needs.', price: 1200, image: '/products/pro1.png' },
  { id: '2', name: 'Mouse', description: 'Ergonomic wireless mouse.', price: 50, image: '/products/mouse.jpg' },
  { id: '3', name: 'Keyboard', description: 'Mechanical keyboard with RGB lighting.', price: 150, image: '/products/keyboard.jpeg' },
];

export default function ProductsPage() {
  const products = mockProducts;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 dark:bg-gray-800">
            <Link href={`/products/${product.id}`}>
              <div className="relative w-full h-56">
                <Image
                  src={product.image}
                  alt={product.name}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-xl"
                />
              </div>
            </Link>
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {product.name}
              </h2>
              <p className="text-sm text-gray-500 truncate mb-2">
                {product.description}
              </p>
              <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mb-4">
                ${product.price}
              </p>
              <Link href={`/products/${product.id}`}>
                <button className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition duration-200">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}