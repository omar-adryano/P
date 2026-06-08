import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../data';
import { Heart, Truck, RefreshCcw, ShieldCheck, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setSelectedImage(0);
      setSelectedSize('');
      setSelectedColor(product.colors[0] || '');
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/" className="text-[#1F6B45] hover:underline">Return to Home</Link>
      </div>
    );
  }

  const handleQuantity = (type: 'inc' | 'dec') => {
    if (type === 'dec' && quantity > 1) setQuantity(q => q - 1);
    if (type === 'inc' && quantity < 10) setQuantity(q => q + 1);
  };

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="mb-8 flex text-sm text-gray-500 uppercase tracking-wider text-[10px] sm:text-xs font-medium">
          <Link to="/" className="hover:text-black">Home</Link>
          <span className="mx-2">/</span>
          <Link to={`/#${product.category.toLowerCase()}`} className="hover:text-black">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-black line-clamp-1">{product.name}</span>
        </nav>

        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          
          {/* Left Column - Images */}
          <div className="flex flex-col-reverse lg:flex-row gap-4 lg:gap-6">
            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible no-scrollbar pb-2 lg:pb-0 w-full lg:w-24 shrink-0">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "relative aspect-[3/5] w-20 lg:w-full shrink-0 overflow-hidden bg-gray-100",
                    selectedImage === index ? "ring-1 ring-black" : "opacity-70 hover:opacity-100"
                  )}
                >
                  <img src={image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="relative w-full aspect-[3/5] lg:aspect-auto lg:h-[800px] bg-gray-100 overflow-hidden group cursor-zoom-in">
              <motion.img 
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-full object-cover object-center" 
              />
            </div>
          </div>

          {/* Right Column - Info */}
          <div className="mt-10 px-4 sm:px-0 lg:mt-0 pt-2">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <p className="text-2xl font-medium text-gray-900">
                {product.price.toLocaleString()} EGP
              </p>
              {product.originalPrice && (
                <p className="text-lg text-gray-500 line-through">
                  {product.originalPrice.toLocaleString()} EGP
                </p>
              )}
            </div>

            {/* Colors */}
            <div className="mb-6 border-t border-gray-100 pt-6">
              <h3 className="text-sm font-medium text-gray-900 uppercase tracking-widest mb-3">
                Color: <span className="text-gray-500 ml-1">{selectedColor}</span>
              </h3>
              <div className="flex items-center space-x-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "px-4 py-2 border text-sm font-bold uppercase tracking-widest transition-all",
                      selectedColor === color 
                        ? "border-[#1F6B45] bg-[#1F6B45] text-white" 
                        : "border-gray-200 text-[#1F6B45] hover:border-[#1F6B45]"
                    )}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8 border-t border-gray-100 pt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-900 uppercase tracking-widest">Size</h3>
                <button className="text-xs font-bold uppercase tracking-[0.2em] text-[#1F6B45] hover:text-[#145A32] transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "flex items-center justify-center py-3 border text-sm font-bold uppercase tracking-widest transition-all",
                      selectedSize === size
                        ? "border-[#1F6B45] bg-[#1F6B45] text-white ring-1 ring-[#1F6B45] ring-offset-1"
                        : "border-gray-200 text-[#1F6B45] hover:border-[#1F6B45]"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {!selectedSize && (
                <p className="mt-2 text-xs text-red-500">Please select a size.</p>
              )}
            </div>

            {/* Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border border-gray-300 h-14 w-full sm:w-32 shrink-0">
                <button 
                  className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-[#1F6B45]"
                  onClick={() => handleQuantity('dec')}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center text-sm font-bold text-[#1F6B45]">{quantity}</span>
                <button 
                  className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-[#1F6B45]"
                  onClick={() => handleQuantity('inc')}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              <button 
                className="flex-1 bg-[#1F6B45] text-white h-14 text-sm font-bold uppercase tracking-widest hover:bg-[#145A32] transition-colors"
                onClick={() => {
                  if(!selectedSize) alert('Please select a size first.');
                  else alert('Added to cart!');
                }}
              >
                Add To Cart
              </button>
              
              <button className="h-14 w-14 border border-gray-300 flex items-center justify-center text-[#1F6B45] hover:bg-gray-50 hover:border-[#1F6B45] transition-colors shrink-0">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 py-6 border-y border-gray-100">
              <div className="flex flex-col items-center justify-center p-4 bg-gray-50 text-center">
                <Truck className="w-6 h-6 mb-2 text-gray-900" />
                <span className="text-xs font-semibold uppercase tracking-widest">Cash On Delivery</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-gray-50 text-center">
                <RefreshCcw className="w-6 h-6 mb-2 text-gray-900" />
                <span className="text-xs font-semibold uppercase tracking-widest">14 Day Returns</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-gray-50 text-center">
                <ShieldCheck className="w-6 h-6 mb-2 text-gray-900" />
                <span className="text-xs font-semibold uppercase tracking-widest">Premium Quality</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-3">Description</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-3">Details & Care</h3>
                <ul className="list-disc pl-5 space-y-1">
                  {product.details.map((detail, i) => (
                    <li key={i} className="text-sm text-gray-600">{detail}</li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
