import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag, Maximize2, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlistItems } = useCart();
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    if (product.hasTimer && product.timerEnd) {
      const interval = setInterval(() => {
        const now = new Date().getTime();
        const end = new Date(product.timerEnd).getTime();
        const diff = end - now;

        if (diff <= 0) {
          clearInterval(interval);
          setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 });
        } else {
          setTimeLeft({
            days: Math.floor(diff / (1000 * 60 * 60 * 24)),
            hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
            secs: Math.floor((diff % (1000 * 60)) / 1000),
          });
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [product]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gray-50 mb-4">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&h=800";
          }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.discount > 0 && (
            <span className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {product.discount}% off
            </span>
          )}
        </div>

        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            onClick={() => toggleWishlist(product)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${
              isWishlisted ? 'bg-primary text-white' : 'bg-white text-text-primary hover:bg-primary hover:text-white'
            }`}
          >
            <Heart size={18} className={isWishlisted ? 'fill-current' : ''} />
          </button>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-text-primary hover:bg-primary hover:text-white transition-all shadow-lg">
            <Maximize2 size={18} />
          </button>
          <button
            onClick={() => addToCart(product)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-text-primary hover:bg-primary hover:text-white transition-all shadow-lg"
          >
            <ShoppingBag size={18} />
          </button>
        </div>

        {/* Countdown Timer */}
        {product.hasTimer && timeLeft && (
          <div className="absolute bottom-4 left-4 right-4 grid grid-cols-4 gap-2">
            {[
              { label: 'Days', val: timeLeft.days },
              { label: 'Hours', val: timeLeft.hours },
              { label: 'Mins', val: timeLeft.mins },
              { label: 'Sec', val: timeLeft.secs },
            ].map((unit) => (
              <div key={unit.label} className="bg-accent rounded-lg p-1 text-center shadow-lg">
                <div className="text-white text-xs font-bold leading-none">{String(unit.val).padStart(2, '0')}</div>
                <div className="text-white/80 text-[8px] uppercase">{unit.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-xs font-medium uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center gap-1">
            <Star size={14} className="fill-accent text-accent" />
            <span className="text-sm font-bold">{product.rating}</span>
          </div>
        </div>
        
        <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
        
        <div className="flex items-center gap-3 mt-auto">
          <span className="text-xl font-display font-bold text-primary">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-gray-400 line-through text-sm">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
      
      {/* Quick Add Mobile */}
      <button
        onClick={() => addToCart(product)}
        className="mt-4 w-full bg-primary/5 text-primary py-3 rounded-xl font-bold md:hidden hover:bg-primary hover:text-white transition-all"
      >
        Add to Cart
      </button>
    </motion.div>
  );
};

export default ProductCard;
