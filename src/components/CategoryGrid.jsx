import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const CategoryGrid = () => {
  return (
    <section id="categories" className="py-20 bg-background">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
        {/* Left Column: Chairs */}
        <motion.div
          whileHover={{ y: -10 }}
          className="bg-[#E9EDF0] p-10 rounded-[40px] relative overflow-hidden flex flex-col justify-between h-[600px]"
        >
          <div className="relative z-10 max-w-[240px]">
            <span className="bg-white/80 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-accent-light mb-4 inline-block">
              1500+ Items
            </span>
            <h2 className="text-5xl font-display font-bold mb-6">Chairs</h2>
            <p className="text-text-secondary mb-8">Discover our collection of ergonomic and stylish chairs for every room.</p>
            <ul className="grid grid-cols-2 gap-y-3 font-medium text-text-secondary">
              {['Gaming', 'Lounge', 'Folding', 'Dining', 'Office', 'Armchair'].map(type => (
                <li key={type} className="hover:text-primary cursor-pointer transition-colors">{type}</li>
              ))}
            </ul>
          </div>
          <div className="absolute right-[-10%] bottom-[-5%] w-[70%] pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=800&auto=format&fit=crop"
              alt="Chair"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&h=800";
              }}
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Right Column: Sofa and Lighting */}
        <div className="grid grid-rows-2 gap-8 h-[600px]">
          {/* Sofa Card */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-[#F2F4F7] p-8 rounded-[40px] relative overflow-hidden flex"
          >
            <div className="relative z-10 w-1/2">
              <span className="bg-white/80 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-accent-light mb-4 inline-block">
                750+ Items
              </span>
              <h2 className="text-4xl font-display font-bold mb-4">Sofa</h2>
              <ul className="space-y-1 text-text-secondary font-medium">
                {['Reception', 'Sectional', 'Armless', 'Curved'].map(type => (
                   <li key={type} className="hover:text-primary cursor-pointer transition-colors">{type}</li>
                ))}
              </ul>
            </div>
            <div className="absolute right-[-5%] top-[-10%] w-[55%] pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop"
                alt="Sofa"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.pexels.com/photos/1866144/pexels-photo-1866144.jpeg?auto=compress&cs=tinysrgb&h=800";
                }}
                className="w-full h-auto drop-shadow-xl"
              />
            </div>
          </motion.div>

          {/* Lighting Card */}
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-[#FFF8F0] p-8 rounded-[40px] relative overflow-hidden flex"
          >
            <div className="relative z-10 w-1/2">
              <span className="bg-white/80 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-accent-light mb-4 inline-block">
                450+ Items
              </span>
              <h2 className="text-4xl font-display font-bold mb-4">Lighting</h2>
              <ul className="space-y-1 text-text-secondary font-medium">
                {['Table', 'Floor', 'Ceiling', 'Wall'].map(type => (
                  <li key={type} className="hover:text-primary cursor-pointer transition-colors">{type} Lights</li>
                ))}
              </ul>
            </div>
            <div className="absolute right-0 bottom-[-10%] w-[50%] pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop"
                alt="Lighting"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.pexels.com/photos/1033036/pexels-photo-1033036.jpeg?auto=compress&cs=tinysrgb&h=800";
                }}
                className="w-full h-auto drop-shadow-xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
