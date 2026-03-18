import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const FlashSale = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 50 }}
          viewport={{ once: true }}
          className="bg-primary-dark rounded-[50px] overflow-hidden relative"
        >
          {/* Decorative Circles */}
          <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-[-50px] left-[-30px] w-48 h-48 bg-accent/20 rounded-full blur-2xl" />

          <div className="grid md:grid-cols-2 gap-10 items-center p-12 md:p-20 relative z-10">
            <div>
              <div className="inline-block bg-accent text-white px-6 py-2 rounded-full font-bold mb-6 animate-pulse">
                Flash Sale!
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-8">
                Get Up To <span className="text-accent underline">50% Off</span> On Modern Furniture
              </h2>
              <p className="text-white/70 text-lg mb-10 max-w-md">
                Don't miss out on our biggest sale of the year. Premium quality at unbeatable prices.
              </p>
              <button className="bg-white text-primary px-10 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-accent hover:text-white transition-all shadow-xl">
                Grab The Deal <ArrowRight size={20} />
              </button>
            </div>
            
            <div className="relative group">
              <img
                src="https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80"
                alt="Sale Furniture"
                className="w-full h-auto rounded-[30px] shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl">
                <div className="text-primary font-bold text-xl">$149.00</div>
                <div className="text-gray-400 line-through text-sm">$299.00</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FlashSale;
