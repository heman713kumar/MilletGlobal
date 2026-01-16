import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Sprout } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isFarmerRoute = location.pathname.includes('farmer');

  return (
    <nav className="bg-white border-b border-stone-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-millet-500 p-1.5 rounded-lg">
                <Sprout className="h-6 w-6 text-white" />
              </div>
              <span className="font-serif text-2xl font-bold text-export-900 tracking-tight">
                Millet<span className="text-millet-500">Global</span>
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/buyer" className={`text-sm font-medium hover:text-millet-700 transition-colors ${location.pathname === '/buyer' ? 'text-millet-700 font-bold' : 'text-stone-600'}`}>
              For Buyers
            </Link>
            <Link to="/farmer" className={`text-sm font-medium hover:text-millet-700 transition-colors ${location.pathname === '/farmer' ? 'text-millet-700 font-bold' : 'text-stone-600'}`}>
              For Farmers
            </Link>
            <Link to="/services" className={`text-sm font-medium hover:text-millet-700 transition-colors ${location.pathname === '/services' ? 'text-millet-700 font-bold' : 'text-stone-600'}`}>
              Services
            </Link>
            <Link to="/partners" className={`text-sm font-medium hover:text-millet-700 transition-colors ${location.pathname === '/partners' ? 'text-millet-700 font-bold' : 'text-stone-600'}`}>
              Directory
            </Link>
            
            <button className="flex items-center gap-1 text-stone-500 hover:text-export-900 text-sm">
              <Globe className="w-4 h-4" />
              <span>EN</span>
            </button>

            <Link 
              to={isFarmerRoute ? "/farmer" : "/buyer"}
              className="bg-export-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-export-800 transition-all shadow-lg shadow-export-900/10"
            >
              Dashboard
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-600 hover:text-export-900">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-stone-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/buyer" className="block px-3 py-2 text-base font-medium text-stone-700 hover:bg-stone-50 rounded-md" onClick={() => setIsOpen(false)}>For Buyers</Link>
            <Link to="/farmer" className="block px-3 py-2 text-base font-medium text-stone-700 hover:bg-stone-50 rounded-md" onClick={() => setIsOpen(false)}>For Farmers</Link>
            <Link to="/services" className="block px-3 py-2 text-base font-medium text-stone-700 hover:bg-stone-50 rounded-md" onClick={() => setIsOpen(false)}>Services</Link>
             <Link to="/partners" className="block px-3 py-2 text-base font-medium text-stone-700 hover:bg-stone-50 rounded-md" onClick={() => setIsOpen(false)}>Partner Directory</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;