import React from 'react';
import { BLOG_POSTS } from '../constants';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Blog = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="space-y-4 mb-16">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-[0.3em]">Style Guide</span>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight uppercase text-blue-900">Fashion Blog</h1>
        <p className="text-slate-600 text-lg max-w-2xl">
          Stay updated with the latest trends, styling tips, and industry insights from our fashion experts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-24">
        {BLOG_POSTS.map((post, i) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
          >
            <div className={`aspect-video lg:aspect-square bg-slate-100 overflow-hidden border-l-8 border-blue-600 ${i % 2 !== 0 ? 'lg:order-2 lg:border-l-0 lg:border-r-8' : ''}`}>
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-xs font-bold text-red-600 uppercase tracking-widest">
                <span>{post.date}</span>
                <div className="w-8 h-[1px] bg-blue-200" />
                <span>Trends</span>
              </div>
              <h2 className="text-4xl font-bold tracking-tight uppercase leading-tight text-blue-900">{post.title}</h2>
              <p className="text-slate-600 text-lg leading-relaxed">{post.excerpt}</p>
              <button className="flex items-center gap-2 font-bold uppercase tracking-widest text-sm border-b-2 border-red-600 pb-1 text-red-600 hover:text-blue-600 hover:border-blue-600 transition-all">
                Read More <ArrowRight size={16} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Newsletter Section */}
      <section className="mt-32 bg-blue-900 text-white p-12 md:p-24 text-center space-y-8 rounded-3xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/20 blur-3xl rounded-full -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 blur-3xl rounded-full -ml-32 -mb-32" />
        
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight uppercase relative z-10">Never Miss an Update</h2>
        <p className="text-blue-100 max-w-xl mx-auto relative z-10">
          Subscribe to our newsletter to receive the latest fashion tips and exclusive offers directly in your inbox.
        </p>
        <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 bg-white/10 border border-white/20 px-6 py-4 text-sm focus:outline-none focus:border-white transition-colors"
          />
          <button className="bg-red-600 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-red-700 transition-colors shadow-lg">
            Join Now
          </button>
        </form>
      </section>
    </div>
  );
};

export default Blog;
