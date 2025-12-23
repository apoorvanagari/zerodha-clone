import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import {BrowserRouter, Routes ,Route} from 'react-router-dom';
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import OpenAccount from './landing_page/OpenAccount';
import reportWebVitals from './reportWebVitals';
import HomePage from './landing_page/home/HomePage';
import  About from './landing_page/about/About';
import Signup from './landing_page/signup/Signup';
import SupportPage from './landing_page/support/SupportPage';
import PricingPage from './landing_page/pricing/PricingPage';
import ProductsPage from './landing_page/products/ProductsPage';
import NotFound from './landing_page/NotFound';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Navbar />
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<About />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/support" element={<SupportPage />} />
    <Route path="/products" element={<ProductsPage />} />
    <Route path="/pricing" element={<PricingPage />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
  <Footer />
  </BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
