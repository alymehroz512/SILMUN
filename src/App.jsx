import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import AIServices from './pages/AIServices';
import DevopsServices from './pages/DevopsServices';
import SalesforceServices from './pages/SalesforceServices';
import ServicenowServices from './pages/ServicenowServices';
import StackServices from './pages/StackServices';
import UIUXServices from './pages/UIUXServices';
import NetDevServices from './pages/NetDevServices';
import Contact from './pages/Contact';
import EcomServices from './pages/EcomServices';




function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/ai-services" element={<AIServices />} />
        <Route path="/devops-services" element={<DevopsServices />} />
        <Route path="/salesforce-services" element={<SalesforceServices />} />
        <Route path="/servicenow-services" element={<ServicenowServices />}/>
        <Route path="/stack-services" element={<StackServices />}/>
        <Route path="/uiux-services" element={<UIUXServices />}/>
        <Route path="/netdev-services" element={<NetDevServices />}/>
        <Route path="/ecom-services" element={<EcomServices />}/>
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App; 