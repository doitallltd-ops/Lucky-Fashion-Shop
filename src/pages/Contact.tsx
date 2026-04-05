import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { motion } from 'motion/react';

const Contact = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-[0.3em]">Get in touch</span>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight uppercase text-blue-900">Contact Us</h1>
            <p className="text-slate-600 text-lg leading-relaxed">
              Have questions about our collection or need assistance with an order? 
              Our team is here to help you find your perfect style.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-blue-50 flex items-center justify-center rounded-full shrink-0 text-blue-600">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-1 text-blue-900">Phone</h4>
                <p className="text-slate-600">080809 99924</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-red-50 flex items-center justify-center rounded-full shrink-0 text-red-600">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-1 text-red-900">Email</h4>
                <p className="text-slate-600">hello@luckyfashionshop.com</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-blue-50 flex items-center justify-center rounded-full shrink-0 text-blue-600">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-1 text-blue-900">Location</h4>
                <p className="text-slate-600">Dharavi, Mumbai, Maharashtra, India</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-widest text-sm text-blue-900">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-blue-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all text-blue-600"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 border border-red-100 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all text-red-600"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 border border-blue-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all text-blue-600"><Twitter size={18} /></a>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-blue-50/50 p-10 space-y-8 rounded-3xl border border-blue-100"
        >
          <h3 className="text-2xl font-bold uppercase tracking-tight text-blue-900">Send a Message</h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-blue-600">Full Name</label>
                <input type="text" className="w-full bg-white border border-blue-100 px-4 py-3 focus:outline-none focus:border-blue-600 transition-colors rounded-xl" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-blue-600">Email Address</label>
                <input type="email" className="w-full bg-white border border-blue-100 px-4 py-3 focus:outline-none focus:border-blue-600 transition-colors rounded-xl" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-blue-600">Subject</label>
              <input type="text" className="w-full bg-white border border-blue-100 px-4 py-3 focus:outline-none focus:border-blue-600 transition-colors rounded-xl" placeholder="Inquiry about..." />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-blue-600">Message</label>
              <textarea rows={6} className="w-full bg-white border border-blue-100 px-4 py-3 focus:outline-none focus:border-blue-600 transition-colors resize-none rounded-xl" placeholder="Your message here..."></textarea>
            </div>
            <button className="w-full bg-blue-600 text-white py-4 font-bold uppercase tracking-[0.2em] hover:bg-red-600 transition-all duration-300 rounded-xl shadow-lg">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>

      {/* Map Section */}
      <div className="mt-24 h-[400px] bg-gray-100 overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.189524675713!2d72.8530555!3d19.0411111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8d9e6e6e6e7%3A0x1234567890abcdef!2sDharavi%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Lucky Fashion Shop Location"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
