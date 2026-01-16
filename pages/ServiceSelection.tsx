import React, { useState } from 'react';
import { Check, X, Truck, FileCheck, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceSelection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-export-900 mb-4">Choose Your Sourcing Model</h1>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Whether you prefer a hands-on approach or a white-glove service, we have a structure that fits your import needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* DIY / Self Service */}
          <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden relative">
            <div className="p-8">
              <div className="inline-block bg-stone-100 text-stone-800 text-xs font-bold px-3 py-1 rounded-full mb-4">SELF-SERVICE</div>
              <h3 className="text-2xl font-bold text-export-900 mb-2">Marketplace Access</h3>
              <p className="text-stone-500 mb-6">Direct connection with farmers. You handle logistics and compliance.</p>
              
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-bold text-export-900">Free</span>
                <span className="text-stone-500 ml-2">/ Transaction</span>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "Unlimited Farmer Directory Search",
                  "Direct Chat with Sellers",
                  "Access to Partner Directory (Logistics, Legal)",
                  "Basic Documentation Templates",
                  "Standard Support"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-stone-600 text-sm">{feature}</span>
                  </li>
                ))}
                 <li className="flex items-start gap-3 opacity-50">
                    <X className="w-5 h-5 text-stone-400 flex-shrink-0" />
                    <span className="text-stone-600 text-sm">Quality Assurance Inspection</span>
                  </li>
                   <li className="flex items-start gap-3 opacity-50">
                    <X className="w-5 h-5 text-stone-400 flex-shrink-0" />
                    <span className="text-stone-600 text-sm">Escrow Payment Handling</span>
                  </li>
              </ul>

              <Link to="/buyer" className="block w-full py-4 px-6 bg-stone-100 text-export-900 font-bold text-center rounded-xl hover:bg-stone-200 transition-colors">
                Start Browsing
              </Link>
            </div>
          </div>

          {/* Full Service / Premium */}
          <div className="bg-export-900 rounded-2xl shadow-xl border border-export-800 overflow-hidden relative transform md:-translate-y-4">
            <div className="absolute top-0 right-0 bg-millet-500 text-white text-xs font-bold px-4 py-1 rounded-bl-xl">RECOMMENDED</div>
            <div className="p-8">
              <div className="inline-block bg-export-800 text-millet-300 text-xs font-bold px-3 py-1 rounded-full mb-4">FULL-SERVICE</div>
              <h3 className="text-2xl font-bold text-white mb-2">Managed Procurement</h3>
              <p className="text-stone-400 mb-6">End-to-end handling from farm gate to your warehouse.</p>
              
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-bold text-white">Custom</span>
                <span className="text-stone-400 ml-2">Quote</span>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "Farmer Vetting & Selection",
                  "On-site Quality Inspection & Lab Testing",
                  "Price Negotiation & Escrow Services",
                  "Customs Clearance & Documentation",
                  "Door-to-Door Logistics Management",
                  "Transit Insurance Included"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="bg-millet-500 rounded-full p-0.5">
                       <Check className="w-3 h-3 text-white flex-shrink-0" />
                    </div>
                    <span className="text-stone-200 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="block w-full py-4 px-6 bg-millet-500 text-white font-bold text-center rounded-xl hover:bg-millet-600 transition-colors shadow-lg shadow-millet-500/20">
                Request Consultation
              </button>
            </div>
          </div>
        </div>
        
        {/* Partner Directory Teaser */}
        <div className="mt-20 text-center">
            <h3 className="text-2xl font-serif font-bold text-export-900 mb-4">Going Self-Service?</h3>
            <p className="text-stone-600 mb-6">Use our vetted Partner Directory to find freight forwarders and legal experts.</p>
            <Link to="/partners" className="inline-flex items-center gap-2 text-millet-700 font-bold hover:underline">
                Browse Directory <Users className="w-5 h-5"/>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceSelection;