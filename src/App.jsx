import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import CategoryGrid from './components/CategoryGrid';
import ProductsSection from './components/ProductsSection';
import FlashSale from './components/FlashSale';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-text-primary">
        <Navbar />
        <CartDrawer />
        <main>
          <Hero />
          <TrustBar />
          <CategoryGrid />
          <ProductsSection />
          <FlashSale />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
