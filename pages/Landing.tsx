import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, TrendingUp, ShieldCheck } from 'lucide-react';

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-stone-900 h-[600px] flex items-center overflow-hidden">
        {/* Background Overlay simulating high-res grain texture */}
        <div className="absolute inset-0 z-0 opacity-40">
           <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Millet field texture" 
            className="w-full h-full object-cover"
           />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-transparent z-10"></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-serif text-white font-bold leading-tight mb-6">
              Ancient Grains.<br/>
              <span className="text-millet-500">Modern Trade.</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-300 mb-8 font-light leading-relaxed">
              The world's first dedicated marketplace connecting verified Indian millet farmers directly with global buyers. Transparent, fair, and efficient.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/buyer" className="bg-millet-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-millet-700 transition-colors text-center shadow-lg shadow-millet-500/30 flex items-center justify-center gap-2">
                I am a Global Buyer <ArrowRight className="w-5 h-5"/>
              </Link>
              <Link to="/farmer" className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-colors text-center flex items-center justify-center gap-2">
                I am a Farmer <ArrowRight className="w-5 h-5"/>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-export-900 mb-4">Why MilletGlobal?</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">We bridge the gap between rural authenticity and international compliance standards.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 bg-stone-50 rounded-2xl border border-stone-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-millet-100 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle2 className="w-6 h-6 text-millet-700" />
              </div>
              <h3 className="text-xl font-bold text-export-900 mb-3">Export Ready</h3>
              <p className="text-stone-600 leading-relaxed">
                Every listed farmer is verified for export capability. We handle QC certificates, lab reports, and packaging standards.
              </p>
            </div>

            <div className="p-8 bg-stone-50 rounded-2xl border border-stone-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-export-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-export-700" />
              </div>
              <h3 className="text-xl font-bold text-export-900 mb-3">Transparent Pricing</h3>
              <p className="text-stone-600 leading-relaxed">
                See Farm Gate, FOB, and CIF prices in real-time. No hidden middleman markups. Direct value transfer to rural communities.
              </p>
            </div>

            <div className="p-8 bg-stone-50 rounded-2xl border border-stone-100 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-green-700" />
              </div>
              <h3 className="text-xl font-bold text-export-900 mb-3">Secure Payments</h3>
              <p className="text-stone-600 leading-relaxed">
                Escrow-protected transactions ensure farmers get paid on dispatch and buyers get quality assurance on delivery.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Aesthetic Break */}
      <section className="py-20 bg-millet-500 text-white overflow-hidden relative">
         <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between">
           <div className="md:w-1/2">
             <h2 className="text-4xl font-serif font-bold mb-6">From Karnataka to California.</h2>
             <p className="text-millet-100 text-lg mb-8">
               Our full-service model handles logistics, customs, and insurance, so you can focus on sourcing the best superfoods for your customers.
             </p>
             <Link to="/services" className="inline-block bg-export-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-export-800 transition-colors">
               Explore Service Models
             </Link>
           </div>
           <div className="md:w-1/3 mt-10 md:mt-0">
             <div className="aspect-square bg-white/10 rounded-full backdrop-blur-md border border-white/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <span className="block text-5xl font-bold mb-2">15k+</span>
                  <span className="block text-millet-100">Tons Exported</span>
                </div>
             </div>
           </div>
         </div>
      </section>
    </div>
  );
};

export default Landing;