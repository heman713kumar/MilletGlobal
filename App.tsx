import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import BuyerDashboard from './pages/BuyerDashboard';
import FarmerDashboard from './pages/FarmerDashboard';
import ServiceSelection from './pages/ServiceSelection';
import PartnerDirectory from './pages/PartnerDirectory';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans text-slate-900">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/buyer" element={<BuyerDashboard />} />
            <Route path="/farmer" element={<FarmerDashboard />} />
            <Route path="/services" element={<ServiceSelection />} />
            <Route path="/partners" element={<PartnerDirectory />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;