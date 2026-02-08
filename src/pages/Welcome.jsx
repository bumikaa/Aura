import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full bg-obsidian flex items-center justify-center overflow-hidden">
      {/* Background visual - Obsidian Mist */}
      <div className="absolute inset-0 opacity-40">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-animation-of-abstract-smoke-in-dark-blue-background-35431-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <h1 className="text-7xl md:text-9xl font-serif gold-gradient mb-8 tracking-[1rem]">
          AURA
        </h1>
        <p className="text-slate-400 tracking-[0.4em] uppercase text-sm mb-12 font-light">
          Scent of Sovereignty
        </p>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/home')}
          className="px-12 py-4 border border-gold rounded-full text-gold uppercase tracking-[0.2em] text-xs font-bold hover:bg-gold hover:text-obsidian transition-all duration-500 gold-border-glow"
        >
          Enter the Store
        </motion.button>
      </motion.div>
    </div>
  );
}
