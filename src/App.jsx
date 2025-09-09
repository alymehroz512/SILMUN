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
import EcomServices from './pages/EcomServices';
import Contact from './pages/Contact';





function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/ai-services" element={<AIServices />} />
        <Route path="/services/devops-services" element={<DevopsServices />} />
        <Route path="/services/salesforce-services" element={<SalesforceServices />} />
        <Route path="/services/servicenow-services" element={<ServicenowServices />}/>
        <Route path="/services/stack-services" element={<StackServices />}/>
        <Route path="/services/uiux-services" element={<UIUXServices />}/>
        <Route path="/services/netdev-services" element={<NetDevServices />}/>
        <Route path="/services/ecom-services" element={<EcomServices />}/>
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App; 