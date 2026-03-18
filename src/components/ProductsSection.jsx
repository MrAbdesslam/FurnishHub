import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

const ProductsSection = () => {
  const [activeTab, setActiveTab] = useState('All Products');
  const tabs = ['All Products', 'Latest Products', 'Best Sellers', 'Featured Products'];

  const filteredProducts = products.filter((product) => {
    if (activeTab === 'All Products') return true;
    if (activeTab === 'Latest Products') return product.tag === 'latest';
    if (activeTab === 'Best Sellers') return product.tag === 'best seller';
    if (activeTab === 'Featured Products') return product.tag === 'featured';
    return true;
  });

  return (
    <section id="shop" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-1 bg-accent rounded-full" />
            <span className="text-accent font-bold uppercase tracking-widest text-sm">Our Products</span>
          </div>
          <h2 className="text-5xl font-display font-bold">
            Our Products <span className="text-primary tracking-tight">Collections</span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105'
                  : 'bg-gray-50 text-text-secondary hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;
