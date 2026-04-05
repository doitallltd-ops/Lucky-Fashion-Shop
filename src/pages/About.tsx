import React from 'react';
import { motion } from 'motion/react';
import { Star, Award, Users, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-24 space-y-24">
      {/* Header */}
      <section className="px-6 max-w-7xl mx-auto text-center space-y-6">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-[0.3em]">Our Story</span>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.9] text-blue-900">
          CRAFTING <br /> <span className="text-red-600">TIMELESS</span> STYLE
        </h1>
        <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Since 2015, Lucky Fashion Shop has been dedicated to bringing premium, 
          hand-selected fashion to the style-conscious individual.
        </p>
      </section>

      {/* Image Grid */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="aspect-[4/5] bg-gray-100 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1000"
            alt="Workshop"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="aspect-[4/5] bg-gray-100 overflow-hidden md:mt-24">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1000"
            alt="Fashion Detail"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Mission */}
      <section className="bg-blue-50 py-24 px-6 border-y border-blue-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold tracking-tight uppercase text-blue-900">Our Mission</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              We believe that fashion is more than just clothing—it's a form of self-expression. 
              Our mission is to empower our customers by providing high-quality, sustainable, 
              and trending pieces that make them feel confident and unique.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <h4 className="text-3xl font-bold text-blue-600">10k+</h4>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Happy Clients</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-3xl font-bold text-red-600">500+</h4>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Unique Styles</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Star, title: 'Quality', color: 'text-red-500' },
              { icon: Award, title: 'Premium', color: 'text-blue-500' },
              { icon: Users, title: 'Community', color: 'text-red-500' },
              { icon: Globe, title: 'Global', color: 'text-blue-500' }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 space-y-4 border border-blue-100 text-center shadow-sm hover:shadow-md transition-shadow">
                <item.icon className={`mx-auto ${item.color}`} size={32} />
                <h4 className="font-bold uppercase tracking-widest text-xs text-slate-900">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold tracking-tight uppercase">The Visionaries</h2>
          <p className="text-gray-500">The creative minds behind Lucky Fashion Shop.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { name: 'Lucky Singh', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600' },
            { name: 'Anita Verma', role: 'Creative Director', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600' },
            { name: 'Raj Patel', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600' }
          ].map((member, i) => (
            <div key={i} className="space-y-4 group">
              <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-bold text-lg uppercase tracking-tight">{member.name}</h4>
                <p className="text-sm text-gray-500 uppercase tracking-widest">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
