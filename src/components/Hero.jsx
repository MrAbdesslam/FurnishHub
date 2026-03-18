import React, { useState, useEffect } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Living Room',
    subtitle: 'Explore Our Modern Furniture Collection',
    description: 'Discover a curated selection of premium Scandinavian furniture designed to bring comfort and elegance to your living space.',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    items: '2,500+ Items',
    accentColor: 'bg-primary'
  },
  {
    id: 2,
    title: 'Bed Room',
    subtitle: 'Sleep in Pure Luxury and Comfort',
    description: 'Transform your bedroom into a sanctuary of peace with our specialized collection of beds and nightstands.',
    image: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    items: '1,500+ Items',
    accentColor: 'bg-accent'
  },
  {
    id: 3,
    title: 'Dining Room',
    subtitle: 'Elegant Dining for Every Occasion',
    description: 'Crafted with passion, our dining sets bring families together around beautiful, timeless pieces.',
    image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    items: '800+ Items',
    accentColor: 'bg-primary-light'
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];
  const nextUp = slides[(currentSlide + 1) % slides.length];

  return (
    <section id="home" className="relative pt-32 pb-16 overflow-hidden min-h-screen flex items-center">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -z-10 rounded-l-[100px]" />
      
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="relative h-[450px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 flex flex-col justify-center"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 font-medium text-sm w-fit">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                {slide.title} Collection
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
                {slide.subtitle.split(' ').map((word, i) => 
                  word === 'Modern' || word === 'Pure' || word === 'Elegant' ? (
                    <span key={i} className="text-primary italic mr-2">{word} </span>
                  ) : (
                    <span key={i} className="mr-2">{word} </span>
                  )
                )}
              </h1>
              
              <p className="text-text-secondary text-lg mb-8 max-w-lg leading-relaxed">
                {slide.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <button className="bg-primary text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                  Shop Now <ArrowRight size={20} />
                </button>
                <button className="border-2 border-primary/20 text-primary px-8 py-4 rounded-full font-bold hover:bg-primary/5 transition-all">
                  View All Products
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Content - Slider */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group"
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-bold">{slide.title}</h3>
                    <p className="text-white/80">{slide.items}</p>
                  </div>
                  <button className="w-12 h-12 bg-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <ArrowRight className="-rotate-45" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls and Next Card */}
          <div className="absolute -bottom-10 left-0 right-0 flex items-center justify-between pointer-events-none">
            <div className="flex gap-4 pointer-events-auto">
              <button 
                onClick={prevSlide}
                className="w-12 h-12 bg-white border-2 border-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-lg"
              >
                <ChevronLeft />
              </button>
              <button 
                onClick={nextSlide}
                className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white hover:bg-accent-light transition-all shadow-lg shadow-accent/20 pointer-events-auto"
              >
                <ChevronRight />
              </button>
            </div>
            
            <motion.div 
              key={nextUp.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="hidden sm:flex items-center gap-4 bg-white p-4 rounded-2xl shadow-xl pointer-events-auto border border-gray-100"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden">
                <img src={nextUp.image} alt="Next" className="w-full h-full object-cover" />
              </div>
              <div className="pr-4">
                <div className="text-[10px] uppercase tracking-widest text-text-secondary font-bold mb-1">Next Up</div>
                <div className="font-bold text-sm leading-tight">{nextUp.title}</div>
                <div className="text-text-secondary text-[10px]">{nextUp.items}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
