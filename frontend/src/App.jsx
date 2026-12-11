import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import SizeGuide from './pages/SizeGuide';
import ReturnPolicy from './pages/ReturnPolicy';
import CarePolicy from './pages/CarePolicy';
import SignupModal from './components/SignupModal';

/**
 * Main Application Component
 * 
 * Sets up routing for the entire application.
 * Header and Footer are rendered on every page.
 */
function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <SignupModal />
        <Header />

        <main className="flex-grow pt-[120px]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product-detail/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/sign-in" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />

            {/* Category Pages (Handled by Products with category prop or search params) */}
            <Route path="/premium-model" element={<Products category="Premium Modal" />} />
            <Route path="/sparkle" element={<Products category="Sparkles" />} />
            <Route path="/stone" element={<Products category="Stone" />} />

            {/* Informational Pages */}
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/size-guide" element={<SizeGuide />} />
            <Route path="/return-policy" element={<ReturnPolicy />} />
            <Route path="/care-policy" element={<CarePolicy />} />

            {/* Fallback for other policy links */}
            <Route path="/shipping-policy" element={<div className="text-center py-20 uppercase font-serif">Shipping Policy Coming Soon</div>} />
            <Route path="/privacy-policy" element={<div className="text-center py-20 uppercase font-serif">Privacy Policy Coming Soon</div>} />
            <Route path="/terms-of-service" element={<div className="text-center py-20 uppercase font-serif">Terms of Service Coming Soon</div>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
