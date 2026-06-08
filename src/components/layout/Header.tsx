import { Link } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'T-Shirts', path: '/tshirts' },
    { name: 'Pants', path: '/pants' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full flex-none h-16 border-b border-[#E5E7EB] px-4 sm:px-8 bg-white flex items-center justify-between">
      
      <div className="flex items-center space-x-4 sm:space-x-12">
        {/* Mobile menu button */}
        <div className="flex items-center lg:hidden">
          <button 
            type="button" 
            className="text-[#1E293B] hover:text-black transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Logo */}
        <Link to="/" className="text-2xl font-black tracking-tighter text-[#1F6B45] uppercase">
          Pucci
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-xs font-semibold uppercase tracking-widest text-gray-500 hover:text-black transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/admin"
            className="text-xs font-bold uppercase tracking-widest text-[#1F6B45] hover:text-[#145A32] transition-colors"
          >
            Admin
          </Link>
        </nav>
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-4 sm:space-x-6">
        <button className="text-[#1E293B] hover:text-black transition-colors">
          <Search className="h-5 w-5" />
        </button>
        <button className="hidden sm:block text-[#1E293B] hover:text-black transition-colors">
          <User className="h-5 w-5" />
        </button>
        <div className="relative">
          <button className="text-[#1E293B] hover:text-black transition-colors">
            <ShoppingCart className="h-5 w-5" />
          </button>
          <span className="absolute -top-2 -right-2 bg-[#1F6B45] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
            2
          </span>
        </div>
        <button className="text-[#1E293B] hover:text-black transition-colors">
          <Heart className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-[#E5E7EB] bg-white lg:hidden">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block px-3 py-2 text-base font-medium uppercase tracking-wide text-[#111827] hover:bg-gray-50 hover:text-[#1F6B45]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
