import React, { useState } from 'react';
import { Search, Filter, Download, ArrowUpRight, BarChart3, Star, BadgeCheck } from 'lucide-react';
import { MOCK_FARMERS } from '../constants';

const BuyerDashboard: React.FC = () => {
  const [currency, setCurrency] = useState('USD');
  const [priceType, setPriceType] = useState<'FOB' | 'CIF'>('FOB');

  // Simple currency converter mock
  const convertPrice = (inr: number) => {
    if (currency === 'INR') return inr;
    if (currency === 'USD') return (inr / 83).toFixed(2);
    if (currency === 'EUR') return (inr / 90).toFixed(2);
    return inr;
  }

  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      {/* Dashboard Header */}
      <header className="bg-white border-b border-stone-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-serif font-bold text-export-900">Marketplace</h1>
              <p className="text-sm text-stone-500">Real-time commodity prices and verified listings.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-stone-100 rounded-lg p-1 border border-stone-200">
                 <button 
                  onClick={() => setPriceType('FOB')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${priceType === 'FOB' ? 'bg-white shadow-sm text-export-900' : 'text-stone-500 hover:text-stone-700'}`}
                 >
                   FOB (Port)
                 </button>
                 <button 
                  onClick={() => setPriceType('CIF')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${priceType === 'CIF' ? 'bg-white shadow-sm text-export-900' : 'text-stone-500 hover:text-stone-700'}`}
                 >
                   CIF (Dest)
                 </button>
              </div>
              
              <select 
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-white border border-stone-300 text-stone-700 text-sm rounded-lg focus:ring-millet-500 focus:border-millet-500 block p-2"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="mt-6 flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="w-5 h-5 text-stone-400" />
              </div>
              <input 
                type="text" 
                className="block w-full p-2.5 pl-10 text-sm text-stone-900 border border-stone-300 rounded-lg bg-white focus:ring-millet-500 focus:border-millet-500" 
                placeholder="Search by variety (e.g. Foxtail), grade, or farmer..." 
              />
            </div>
            <button className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-50">
              <Filter className="w-4 h-4" />
              More Filters
            </button>
             <button className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-stone-700 bg-white border border-stone-300 rounded-lg hover:bg-stone-50">
              <Download className="w-4 h-4" />
              Export Data
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Market Ticker */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Pearl Millet", price: "$420/MT", trend: "+2.1%" },
            { label: "Foxtail Millet", price: "$550/MT", trend: "+0.5%" },
            { label: "Sorghum", price: "$380/MT", trend: "-1.2%" },
            { label: "Finger Millet", price: "$490/MT", trend: "+1.8%" },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm">
              <p className="text-xs text-stone-500 uppercase tracking-wider font-semibold">{item.label}</p>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xl font-bold text-export-900">{item.price}</span>
                <span className={`text-xs font-medium ${item.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {item.trend}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Listings Table */}
        <div className="bg-white rounded-xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-stone-600">
              <thead className="text-xs text-stone-500 uppercase bg-stone-50 border-b border-stone-200">
                <tr>
                  <th scope="col" className="px-6 py-3">Product / Variety</th>
                  <th scope="col" className="px-6 py-3">Farmer / Origin</th>
                  <th scope="col" className="px-6 py-3">Certifications</th>
                  <th scope="col" className="px-6 py-3">Qty (Tons)</th>
                  <th scope="col" className="px-6 py-3">Price / Kg</th>
                  <th scope="col" className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_FARMERS.map(farmer => (
                  farmer.products.map(product => (
                    <tr key={product.id} className="bg-white border-b hover:bg-stone-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img className="w-10 h-10 rounded object-cover" src={product.imageUrl} alt={product.variety} />
                          <div>
                            <div className="font-bold text-export-900">{product.type}</div>
                            <div className="text-xs text-stone-500">{product.variety} • {product.grade}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                           {farmer.verified && <BadgeCheck className="w-4 h-4 text-blue-500" />}
                           <span className="font-medium text-stone-900">{farmer.name}</span>
                        </div>
                        <div className="text-xs text-stone-500">{farmer.location}, {farmer.state}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {product.certifications.map(cert => (
                            <span key={cert} className="bg-green-50 text-green-700 text-[10px] px-2 py-0.5 rounded-full border border-green-100 font-medium">
                              {cert}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono">
                        {product.availableQuantity} MT
                      </td>
                      <td className="px-6 py-4 font-mono font-bold text-export-900">
                        {currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '₹'}
                        {convertPrice(product.pricePerKg)}
                        <span className="text-[10px] font-normal text-stone-500 ml-1">/{priceType}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="text-stone-400 hover:text-export-900 p-2 border border-stone-200 rounded-lg hover:bg-stone-100">
                            <BarChart3 className="w-4 h-4" />
                          </button>
                          <button className="bg-export-900 text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-export-800 transition-colors flex items-center gap-1">
                            Request Quote <ArrowUpRight className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-stone-200 bg-stone-50 text-center">
            <button className="text-sm font-medium text-millet-700 hover:text-millet-900">View All 142 Listings</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BuyerDashboard;