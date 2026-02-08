import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="pt-20 min-h-screen flex flex-col bg-[#050505]">
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        {/* Hero Section - Using the AURA brand wallpaper */}
        <section className="relative h-[60vh] rounded-3xl overflow-hidden mb-20 group border border-[#D4AF37]/20">
          <img 
            src="https://splashfragrance.in/wp-content/uploads/2018/11/perfume-1.png" 
            alt="Signature Fragrance"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center p-6">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-serif text-white mb-6 uppercase tracking-widest font-light"
            >
              The 2026 Collection
            </motion.h2>
            <p className="text-[#D4AF37] tracking-[0.4em] font-light text-sm uppercase">CRAFTED BY BUMIKAA</p>
          </div>
        </section>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Men's Collection - HIS SIGNATURE */}
          <motion.div 
            whileHover={{ y: -10 }}
            onClick={() => navigate('/men')}
            className="cursor-pointer group relative h-[500px] rounded-2xl overflow-hidden border border-[#D4AF37]/10"
          >
            <img 
              src="https://img.freepik.com/premium-photo/man-spraying-perfume-hand_220873-7658.jpg" 
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
              alt="For Men"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-3xl font-serif text-white mb-2 tracking-widest uppercase">FOR HIM</h3>
              <div className="w-12 h-[1px] bg-[#D4AF37] mb-2"></div>
              <p className="text-[#D4AF37] text-xs tracking-[0.3em] font-light opacity-0 group-hover:opacity-100 transition-opacity">PREMIER SELECTION</p>
            </div>
          </motion.div>

          {/* Women's Collection - HER ESSENCE */}
          <motion.div 
            whileHover={{ y: -10 }}
            onClick={() => navigate('/women')}
            className="cursor-pointer group relative h-[500px] rounded-2xl overflow-hidden border border-[#D4AF37]/10"
          >
            <img 
              src="https://img.freepik.com/premium-photo/womans-with-perfum-bottle-woman-with-bottle-perfume_293990-395.jpg" 
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
              alt="For Women"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-3xl font-serif text-white mb-2 tracking-widest uppercase">FOR HER</h3>
              <div className="w-12 h-[1px] bg-[#D4AF37] mb-2"></div>
              <p className="text-[#D4AF37] text-xs tracking-[0.3em] font-light opacity-0 group-hover:opacity-100 transition-opacity">LUXURY ESSENCE</p>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}