import React from 'react';
import { Sprout } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-export-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-4">
              <div className="bg-millet-500 p-1.5 rounded-lg">
                <Sprout className="h-5 w-5 text-white" />
              </div>
              <span className="font-serif text-xl font-bold text-white tracking-tight">
                Millet<span className="text-millet-500">Global</span>
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Connecting Indian heritage grains with the modern global pantry. 
              Bridging the gap between rural farms and international markets.
            </p>
          </div>
          
          <div>
            <h4 className="text-millet-300 font-semibold mb-4 text-sm uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li><a href="#" className="hover:text-white">Buyer Marketplace</a></li>
              <li><a href="#" className="hover:text-white">Farmer Registration</a></li>
              <li><a href="#" className="hover:text-white">Service Tiers</a></li>
              <li><a href="#" className="hover:text-white">Partner Directory</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-millet-300 font-semibold mb-4 text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li><a href="#" className="hover:text-white">Export Guidelines</a></li>
              <li><a href="#" className="hover:text-white">Millet Grades & Standards</a></li>
              <li><a href="#" className="hover:text-white">Logistics Calculator</a></li>
              <li><a href="#" className="hover:text-white">Market Reports</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-millet-300 font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li>Mumbai, India</li>
              <li>Rotterdam, Netherlands</li>
              <li>support@milletglobal.com</li>
              <li>+91 999 999 9999</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-export-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
          <p>© 2024 MilletGlobal. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Export Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;