import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CookiesProvider } from 'react-cookie'; // 1. Import CookiesProvider
import Navbar from './landing_page/Navbar.jsx';
import Footer from './landing_page/Footer.jsx';
import HomePage from './landing_page/home/HomePage.jsx';
import Signup from './landing_page/signup/Signup.jsx';
import Login from './landing_page/login/login.jsx';
import About from './landing_page/about/About.jsx';
import Products from './landing_page/products/ProductPage.jsx';
import Pricing from './landing_page/pricing/PricingPage.jsx';
import Support from './landing_page/support/SupportPage.jsx';
import Notfound from './landing_page/Notfound.jsx';

createRoot(document.getElementById('root')).render(
  <CookiesProvider> 
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/support" element={<Support />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </CookiesProvider>
);