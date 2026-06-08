import { useParams } from 'react-router-dom';
import { getProductsByCategory, CATEGORY_BANNERS } from '../data';
import ProductCard from '../components/ui/ProductCard';

export default function CategoryPage({ category }: { category: string }) {
  const banner = CATEGORY_BANNERS.find(b => b.category.toLowerCase() === category.toLowerCase());
  // The global PRODUCTS list is loaded in data.ts. We should filter ALL products of that category.
  // In `data.ts`, `getProductsByCategory` currently limits to 8. We should create a new method or fetch all.
  // We can just filter here.
  const products = getProductsByCategory(category, true); // We'll add an `all` param to data.ts

  if (!banner) return null;

  return (
    <main className="flex-1 w-full bg-white pb-32">
      <section className="h-[250px] sm:h-[350px] relative flex items-center overflow-hidden mb-12">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src={banner.image} 
          alt={banner.title} 
          className="absolute inset-0 w-full h-full object-cover object-top" 
        />
        <div className="relative z-20 w-full text-center px-4 pt-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#1F6B45] mb-2 drop-shadow-md">
            {banner.subtitle}
          </h2>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase drop-shadow-lg">
            {banner.title}
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-[1300px] px-8 sm:px-12 md:px-24 lg:px-32">
        <div className="flex justify-between items-center mb-8 border-b border-gray-200 pb-4">
          <div className="text-sm text-gray-500 font-medium">
            Showing {products.length} Products
          </div>
          <div className="flex gap-4">
            <select className="border border-gray-200 bg-white rounded-lg px-4 py-2 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#1F6B45]">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest Arrivals</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16 gap-x-8 sm:gap-x-12 lg:gap-x-16">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Pagination ready layout */}
        <div className="mt-24 border-t border-gray-200 pt-8 flex justify-center">
          <nav className="flex items-center gap-2">
            <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 border border-transparent hover:border-gray-300 rounded-md transition-colors" disabled>
              Previous
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-md bg-[#1F6B45] text-white text-sm font-medium">
              1
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-md text-gray-500 hover:bg-gray-50 text-sm font-medium transition-colors">
              2
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 border border-transparent hover:border-gray-300 rounded-md transition-colors">
              Next
            </button>
          </nav>
        </div>
      </div>
    </main>
  );
}
