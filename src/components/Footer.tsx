import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-50/50 border-t border-blue-100 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <Link to="/" className="text-xl font-bold tracking-tighter text-blue-600">
            LUCKY<span className="text-red-600">FASHION</span>
          </Link>
          <p className="text-slate-500 text-sm leading-relaxed">
            Elevating your style with curated premium collections. Quality meets modern design in every piece we offer.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-blue-400 hover:text-blue-600 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-blue-400 hover:text-blue-600 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-blue-400 hover:text-blue-600 transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-blue-900">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/shop" className="hover:text-blue-600 transition-colors">Shop All</Link></li>
            <li><Link to="/about" className="hover:text-blue-600 transition-colors">About Us</Link></li>
            <li><Link to="/blog" className="hover:text-blue-600 transition-colors">Fashion Blog</Link></li>
            <li><Link to="/contact" className="hover:text-blue-600 transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-blue-900">Customer Care</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#" className="hover:text-blue-600 transition-colors">Shipping Info</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">Returns & Exchanges</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">Terms & Conditions</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-blue-900">Newsletter</h4>
          <p className="text-slate-500 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
          <form className="flex flex-col space-y-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white border border-blue-100 px-4 py-2 text-sm focus:outline-none focus:border-blue-600 transition-colors rounded-lg"
            />
            <button className="bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-red-600 transition-all duration-300 rounded-lg shadow-sm">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-blue-100 flex flex-col md:row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-xs text-slate-400">© 2026 Lucky Fashion Shop. All rights reserved.</p>
        <div className="flex space-x-6 text-xs text-slate-400">
          <span className="flex items-center gap-1"><Phone size={12} className="text-blue-400" /> 080809 99924</span>
          <span className="flex items-center gap-1"><MapPin size={12} className="text-red-400" /> Mumbai, India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
