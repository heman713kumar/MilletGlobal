import React, { useState } from 'react';
import { Search, MapPin, Star, Phone, Mail } from 'lucide-react';
import { MOCK_PARTNERS } from '../constants';

const PartnerDirectory: React.FC = () => {
  const [filterType, setFilterType] = useState('All');

  const filteredPartners = filterType === 'All' 
    ? MOCK_PARTNERS 
    : MOCK_PARTNERS.filter(p => p.type === filterType);

  return (
    <div className="bg-stone-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="text-3xl font-serif font-bold text-export-900 mb-2">Partner Directory</h1>
          <p className="text-stone-600">Verified logistics providers, inspection agencies, and customs brokers for self-service trades.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 flex-shrink-0">
             <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm sticky top-24">
               <h3 className="font-bold text-export-900 mb-4">Category</h3>
               <div className="space-y-2">
                 {['All', 'Logistics', 'Inspection', 'Customs', 'Legal'].map(type => (
                   <label key={type} className="flex items-center space-x-2 cursor-pointer">
                     <input 
                      type="radio" 
                      name="type" 
                      checked={filterType === type}
                      onChange={() => setFilterType(type)}
                      className="text-millet-500 focus:ring-millet-500" 
                     />
                     <span className="text-sm text-stone-700">{type}</span>
                   </label>
                 ))}
               </div>

               <div className="mt-8">
                 <h3 className="font-bold text-export-900 mb-4">Location</h3>
                 <div className="relative">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                    <input type="text" placeholder="Port or City" className="w-full pl-9 p-2 text-sm border border-stone-300 rounded-lg" />
                 </div>
               </div>
             </div>
          </div>

          {/* Results Grid */}
          <div className="flex-grow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPartners.map(partner => (
                <div key={partner.id} className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4 mb-4">
                    <img src={partner.logoUrl} alt={partner.name} className="w-16 h-16 rounded-lg object-cover bg-stone-100 border border-stone-100" />
                    <div>
                      <h3 className="font-bold text-lg text-export-900">{partner.name}</h3>
                      <span className="inline-block bg-stone-100 text-stone-600 text-xs px-2 py-0.5 rounded mt-1">{partner.type}</span>
                      <div className="flex items-center gap-1 mt-1 text-yellow-500 text-sm">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-bold">{partner.rating}</span>
                        <span className="text-stone-400 font-normal">(120 Reviews)</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm text-stone-600 mb-6">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-0.5 text-stone-400" />
                      <span>{partner.locations.join(', ')}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center gap-2 py-2 px-4 border border-stone-200 rounded-lg text-sm font-medium text-stone-700 hover:bg-stone-50">
                      <Phone className="w-4 h-4" /> Call
                    </button>
                    <button className="flex items-center justify-center gap-2 py-2 px-4 bg-export-900 text-white rounded-lg text-sm font-medium hover:bg-export-800">
                      <Mail className="w-4 h-4" /> Inquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerDirectory;