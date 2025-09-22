import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ProductListingPage from './ProductListingPage';
import ShoppingCartPage from './ShoppingCartPage'; // Import the new component
import Header from './Header';
import './App.css';

function LandingPage() {
  return (
    <div className="landing-container">
      <h1>Verdant Ventures</h1>
      <p>
        Welcome to Verdant Ventures, where we believe every home deserves a touch of green. We offer a curated selection of beautiful, healthy houseplants to brighten your space and purify your air.
      </p>
      <Link to="/products" className="button-link">
        <button>Get Started</button>
      </Link>
    </div>
  );
}

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<React.Fragment><Header /><ProductListingPage /></React.Fragment>} />
        <Route path="/cart" element={<React.Fragment><Header /><ShoppingCartPage /></React.Fragment>} />
      </Routes>
    </div>
  );
}

export default App;