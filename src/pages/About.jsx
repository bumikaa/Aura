import React from 'react';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="pt-32 min-h-screen flex flex-col">
      <div className="max-w-4xl mx-auto px-6 w-full flex-1">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <span className="text-gold tracking-[0.5em] text-[10px] uppercase mb-4 block">The Heritage</span>
          <h1 className="text-5xl font-serif mb-12 gold-gradient">Bumikaa's Vision</h1>
          <div className="space-y-8 text-lg font-light text-slate-400 leading-relaxed italic">
            <p>
              "Fragrance is the most intense form of memory. It is the aura we leave behind when we exit a room, and the statement we make without saying a word."
            </p>
            <p className="text-gold not-italic">— Bumikaa, Master Parfumeur</p>
          </div>
        </motion.div>

        <section className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="glass-morphism p-1 rounded-2xl overflow-hidden gold-border-glow">
             <img src="https://static.vecteezy.com/system/resources/thumbnails/050/078/636/small/gold-sand-in-a-perfume-bottle-of-golden-liquid-with-sparkling-glass-photo.jpg" alt="Process" className="rounded-xl" />
          </div>
          <div className="space-y-6">
            <h3 className="text-2xl font-serif text-white">The Craft</h3>
            <p className="text-slate-400 font-light text-sm leading-8">
              Every bottle of AURA is a testament to the founder’s obsession with excellence. Bumikaa sources rare resins from the depths of the Orient and delicate blooms from the Grasse valleys to create complex symphonies that evolve on the skin throughout the day.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="border border-gold/20 p-4 text-center">
                <p className="text-gold font-serif text-xl">100%</p>
                <p className="text-slate-500 text-[10px] uppercase tracking-widest">Natural Oils</p>
              </div>
              <div className="border border-gold/20 p-4 text-center">
                <p className="text-gold font-serif text-xl">Limited</p>
                <p className="text-slate-500 text-[10px] uppercase tracking-widest">Batch Runs</p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
