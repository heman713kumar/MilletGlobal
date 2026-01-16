import React, { useState } from 'react';
import { Mic, Camera, Upload, Package, ChevronRight, Check } from 'lucide-react';

const FarmerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'listings' | 'add'>('listings');
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="bg-stone-100 min-h-screen pb-20">
      {/* Mobile-first Header */}
      <div className="bg-millet-500 px-4 py-6 text-white rounded-b-3xl shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-millet-100 text-sm mb-1">Namaste, Rajesh Ji</p>
          <h1 className="text-3xl font-serif font-bold">My Farm</h1>
          <div className="mt-4 flex gap-4 text-sm font-medium">
             <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg">
               <span className="block opacity-80 text-xs">Active Orders</span>
               <span className="text-xl font-bold">3</span>
             </div>
             <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg">
               <span className="block opacity-80 text-xs">Revenue</span>
               <span className="text-xl font-bold">₹4.2L</span>
             </div>
          </div>
        </div>
        <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
          <Package className="w-40 h-40" />
        </div>
      </div>

      <div className="px-4 -mt-6 relative z-20">
        <div className="bg-white rounded-xl shadow-sm p-2 flex">
          <button 
            onClick={() => setActiveTab('listings')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-colors ${activeTab === 'listings' ? 'bg-millet-100 text-millet-900' : 'text-stone-500'}`}
          >
            My Products
          </button>
          <button 
            onClick={() => setActiveTab('add')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-colors ${activeTab === 'add' ? 'bg-millet-100 text-millet-900' : 'text-stone-500'}`}
          >
            + Sell New
          </button>
        </div>
      </div>

      <div className="p-4 mt-2">
        {activeTab === 'listings' ? (
          <div className="space-y-4">
             {/* Product Card */}
             <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-sm flex gap-4">
               <img src="https://picsum.photos/100/100?random=10" className="w-20 h-20 rounded-lg object-cover bg-stone-100" alt="Millet" />
               <div className="flex-1">
                 <div className="flex justify-between items-start">
                   <h3 className="font-bold text-lg text-stone-800">Pearl Millet (Bajra)</h3>
                   <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Live</span>
                 </div>
                 <p className="text-stone-500 text-sm mt-1">50 Tons Available</p>
                 <p className="text-millet-700 font-bold mt-2">₹35 / Kg</p>
               </div>
             </div>
             
             {/* Empty State / CTA */}
             <div className="text-center py-8">
               <p className="text-stone-400 text-sm">You have 1 active listing.</p>
             </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-stone-800 mb-6">Add New Harvest</h2>
            
            {/* Voice Input */}
            <div className="mb-8 text-center">
              <p className="text-sm text-stone-500 mb-3">Tap mic to speak details in Hindi or English</p>
              <button 
                onClick={() => setIsRecording(!isRecording)}
                className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto transition-all ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-millet-500 shadow-lg shadow-millet-500/40'}`}
              >
                <Mic className="w-8 h-8 text-white" />
              </button>
              {isRecording && <p className="text-xs text-red-500 mt-2">Listening...</p>}
            </div>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Select Crop Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Pearl Millet', 'Foxtail', 'Finger', 'Sorghum'].map(type => (
                    <div key={type} className="border border-stone-200 rounded-lg p-3 text-center hover:bg-millet-50 hover:border-millet-300 cursor-pointer">
                      <span className="text-sm font-medium">{type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Upload Photos</label>
                <div className="border-2 border-dashed border-stone-300 rounded-xl p-8 text-center bg-stone-50">
                   <Camera className="w-8 h-8 text-stone-400 mx-auto mb-2" />
                   <span className="text-sm text-stone-500">Tap to take photo</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-stone-700 mb-2">Quantity (Tons)</label>
                <input type="number" className="w-full p-4 text-lg border border-stone-300 rounded-xl" placeholder="0" />
              </div>

              <button className="w-full bg-millet-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2">
                Submit for Verification <ChevronRight />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerDashboard;