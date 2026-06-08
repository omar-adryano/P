import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="flex-none h-auto sm:h-12 bg-[#1E293B] px-4 sm:px-8 py-4 sm:py-0 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-400 uppercase tracking-widest gap-4 sm:gap-0">
      <div className="text-center sm:text-left">&copy; {new Date().getFullYear()} PUCCI MEN'S FASHION. ALL RIGHTS RESERVED.</div>
      <div className="flex space-x-6">
        <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
        <Link to="#" className="hover:text-white transition-colors">Shipping & Returns</Link>
        <Link to="#" className="hover:text-white transition-colors">Store Locator</Link>
      </div>
    </footer>
  );
}
