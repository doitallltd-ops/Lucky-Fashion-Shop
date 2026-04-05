import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, TESTIMONIALS, BLOG_POSTS } from '../constants';
import ProductCard from '../components/ProductCard';

const Home = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1920"
            alt="Hero Fashion"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-4 py-1 bg-blue-600/80 backdrop-blur-md text-xs font-bold uppercase tracking-[0.3em] mb-6">
              Spring Collection 2026
            </span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]">
              ELEVATE YOUR <br /> <span className="text-red-500">STYLE</span> GAME
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-lg leading-relaxed">
              Discover the latest trends in premium fashion. Curated pieces for those who dare to stand out.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="bg-blue-600 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-red-600 transition-all duration-300 flex items-center gap-2 shadow-xl"
              >
                Shop Collection <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="bg-transparent border border-white text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-6 right-6 flex justify-between items-end text-white/60 text-[10px] font-bold uppercase tracking-[0.5em]">
          <div className="flex items-center gap-4">
            <span>SCROLL TO EXPLORE</span>
            <div className="w-12 h-[1px] bg-blue-500/30" />
          </div>
          <div className="flex items-center gap-2">
            <Star size={12} className="fill-red-500 text-red-500" />
            <span className="text-blue-400">4.8 RATING</span>
          </div>
        </div>
      </section>

      {/* Business Overview */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square bg-slate-100 overflow-hidden border-8 border-blue-50 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000"
              alt="Store Front"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="space-y-8">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-[0.3em]">The Boutique</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">LUCKY <span className="text-red-600">FASHION</span> SHOP</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Located in the heart of Mumbai, Lucky Fashion Shop has been a beacon of style for over a decade. 
              We pride ourselves on offering a curated selection of premium apparel that blends traditional 
              craftsmanship with modern aesthetics.
            </p>
            <div className="flex items-center gap-4 text-sm font-bold">
              <div className="flex items-center gap-1 text-red-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-current" />
                ))}
              </div>
              <span className="text-blue-600">4.8 (500+ Reviews)</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500">
              <MapPin size={18} className="text-red-500" />
              <span>Dharavi, Mumbai, Maharashtra</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <span className="text-xs font-bold text-red-600 uppercase tracking-[0.3em]">New Arrivals</span>
            <h2 className="text-4xl font-bold tracking-tight text-blue-900">FRESH DROPS</h2>
          </div>
          <Link to="/shop" className="text-sm font-bold uppercase tracking-widest border-b-2 border-blue-600 pb-1 text-blue-600 hover:text-red-600 hover:border-red-600 transition-all">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {PRODUCTS.filter(p => p.isNew).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-blue-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-[0.3em]">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">WHAT OUR CLIENTS SAY</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6 p-8 border border-blue-800 bg-blue-950/50 backdrop-blur-sm"
              >
                <div className="flex text-red-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(t.rating) ? "fill-current" : ""} />
                  ))}
                </div>
                <p className="text-blue-100 italic leading-relaxed">"{t.content}"</p>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest text-red-400">{t.name}</h4>
                  <p className="text-xs text-blue-400">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-[0.3em]">Fashion Blog</span>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">STYLE INSIGHTS</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post) => (
            <Link key={post.id} to="/blog" className="group space-y-6">
              <div className="aspect-video overflow-hidden bg-slate-100 border-b-4 border-red-600">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-red-600 uppercase tracking-widest">{post.date}</p>
                <h3 className="text-2xl font-bold text-blue-900 group-hover:text-red-600 transition-colors">{post.title}</h3>
                <p className="text-slate-600 line-clamp-2">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
