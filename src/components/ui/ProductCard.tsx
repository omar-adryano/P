import { Link } from 'react-router-dom';
import { Product } from '../../types';
import { motion } from 'motion/react';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getColorClass = (colorName: string) => {
    const c = colorName.toLowerCase();
    if (c.includes('black')) return 'bg-black';
    if (c.includes('white')) return 'bg-white border border-gray-300';
    if (c.includes('navy')) return 'bg-blue-900';
    if (c.includes('grey') || c.includes('gray')) return 'bg-gray-500';
    if (c.includes('sand') || c.includes('beige')) return 'bg-[#d2b48c]';
    if (c.includes('green') || c.includes('olive')) return 'bg-green-800';
    if (c.includes('burgundy') || c.includes('red')) return 'bg-red-900';
    return 'bg-gray-200';
  };

  return (
    <motion.div 
      className="flex flex-col group items-center bg-white p-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 1. Product Image */}
      <Link to={`/product/${product.id}`} className="block w-full mb-6 relative">
        <div className="relative aspect-[4/7] bg-white overflow-hidden flex items-center justify-center">
          <img
            src={isHovered && product.images.length > 1 ? product.images[1] : product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        </div>
      </Link>

      {/* 2. Product Name */}
      <Link to={`/product/${product.id}`} className="text-sm font-bold text-[#1B5E20] uppercase text-center mb-3 hover:opacity-80 transition-opacity">
        {product.name}
      </Link>

      {/* 3. Price */}
      <div className="text-xl font-bold text-gray-900 text-center mb-8">
        {product.price.toLocaleString()} EGP
      </div>

      {/* 4. Size Options */}
      <div className="flex gap-2 justify-center mb-6">
        {product.sizes.map(size => (
          <span key={size} className="w-8 h-8 flex items-center justify-center border border-gray-300 text-xs font-semibold text-gray-700 bg-white hover:border-black transition-colors cursor-pointer">
            {size}
          </span>
        ))}
      </div>

      {/* 5. Color Selector */}
      <div className="flex gap-3 justify-center items-center mb-10">
        {product.colors && product.colors.map((color, idx) => (
          <div 
            key={idx} 
            className={`w-4 h-4 rounded-full ${getColorClass(color)} ring-1 ring-black/10`} 
            title={color}
          />
        ))}
      </div>

      {/* 6. Add To Cart Button */}
      <button className="bg-[#1B5E20] hover:bg-[#145A32] text-white rounded-full w-[170px] h-[48px] text-[11px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center shrink-0">
        Add To Cart
      </button>

    </motion.div>
  );
}
