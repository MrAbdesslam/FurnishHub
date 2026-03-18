import React from 'react';
import { TreeDeciduous, Facebook, Instagram, Twitter, Youtube, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#1A1A1A] text-white pt-20 pb-10">
      <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg">
              <TreeDeciduous size={24} />
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">
              FurnishHub
            </span>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Crafting beautiful spaces with premium Scandinavian furniture since 2010. Your comfort is our priority.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Column 1 */}
        <div>
          <h3 className="text-xl font-bold mb-6">Company</h3>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Our Blog</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-xl font-bold mb-6">Support</h3>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-bold mb-6">Newsletter</h3>
          <p className="text-gray-400 mb-6">Subscribe to get latest updates and offers.</p>
          <div className="relative">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full bg-white/5 border border-white/10 px-6 py-4 rounded-full focus:outline-none focus:border-primary transition-colors"
            />
            <button className="absolute right-2 top-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary-light transition-colors">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 pt-10 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} FurnishHub. All rights reserved. Built with love for modern homes.</p>
      </div>
    </footer>
  );
};

export default Footer;
