import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ui/ProductCard';
import { getProductsByCategory, CATEGORY_BANNERS } from '../data';

const Hero = () => {
  const scrollToProducts = () => {
    const productsSection = document.getElementById('t-shirts');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] lg:h-screen flex items-center justify-center overflow-hidden bg-[#1B5E20]">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      
      {/* Dark Overlay 35% */}
      <div className="absolute inset-0 bg-black/35 z-10"></div>
      
      {/* Hero Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 mt-16">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
           className="flex flex-col items-center"
        >
          <span className="text-white text-xs sm:text-sm font-bold uppercase tracking-[0.4em] mb-6 drop-shadow-md">
            PUCCI
          </span>
          <h1 className="text-5xl sm:text-7xl font-bold text-white leading-tight mb-4 tracking-tighter drop-shadow-lg">
            Premium<br/>Men's Essentials
          </h1>
          <p className="text-white/90 text-sm sm:text-base font-light tracking-widest uppercase mb-12 drop-shadow-md">
            Crafted for Modern Men
          </p>
          
          <button 
            onClick={scrollToProducts}
            className="bg-[#1B5E20] text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#145A32] hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Explore Collection
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 cursor-pointer flex flex-col items-center text-white/80 hover:text-white transition-colors"
        onClick={scrollToProducts}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <ChevronDown className="w-8 h-8 font-light" />
      </motion.div>
    </section>
  );
};

const CategoryBanner = ({ banner }: { banner: any }) => {
  return (
    <section className="h-[250px] sm:h-[350px] relative flex items-center overflow-hidden mb-12">
      <div className="absolute inset-0 bg-black/40 z-10"></div>
      <img 
        src={banner.image} 
        alt={banner.title} 
        className="absolute inset-0 w-full h-full object-cover object-top" 
      />
      <div className="relative z-20 w-full text-center px-4">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#1F6B45] mb-2 drop-shadow-md">
          {banner.subtitle}
        </h2>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tighter uppercase drop-shadow-lg">
          {banner.title}
        </h1>
      </div>
    </section>
  );
};

const CategorySection = ({ id, banner }: { id: string, banner: any }) => {
  const products = getProductsByCategory(banner.category);
  if (!products.length) return null;
  
  return (
    <div id={id.toLowerCase()} className="pt-16 pb-32">
      <CategoryBanner banner={banner} />
      
      <div className="mx-auto max-w-[1300px] px-8 sm:px-12 md:px-24 lg:px-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16 gap-x-8 sm:gap-x-12 lg:gap-x-16 h-full overflow-hidden">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
          <Link 
            to={banner.category === "T-Shirts" ? "/tshirts" : "/pants"}
            className="border-2 border-[#1F6B45] text-[#1F6B45] px-10 py-4 text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#1F6B45] hover:text-white transition-colors"
          >
            {banner.buttonText}
          </Link>
        </div>
      </div>
    </div>
  );
};



export default function Home() {
  return (
    <main className="flex-1 w-full bg-white">
      <Hero />
      <CategorySection id="t-shirts" banner={CATEGORY_BANNERS[0]} />
      <CategorySection id="pants" banner={CATEGORY_BANNERS[1]} />
    </main>
  );
}

