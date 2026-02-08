import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gold/10 bg-black/40 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif gold-gradient font-bold tracking-widest">AURA</h3>
            <p className="text-slate-400 font-light leading-relaxed max-w-xs">
              Founded by <span className="text-gold italic">Bumikaa</span>, AURA represents the zenith of olfactory craftsmanship, blending ancestral heritage with modern decadence.
            </p>
          </div>
          <div>
            <h4 className="text-gold uppercase tracking-widest text-sm font-semibold mb-6">Concierge</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-light">
              <li className="hover:text-gold cursor-pointer transition-colors">Shipping Etiquette</li>
              <li className="hover:text-gold cursor-pointer transition-colors">Private Consultations</li>
              <li className="hover:text-gold cursor-pointer transition-colors">Bespoke Gifting</li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold uppercase tracking-widest text-sm font-semibold mb-6">Mailing List</h4>
            <div className="flex">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-transparent border border-gold/30 p-3 flex-1 text-xs focus:outline-none focus:border-gold"
              />
              <button className="bg-gold text-obsidian px-6 text-[10px] font-bold tracking-tighter hover:bg-gold-light transition-colors">JOIN</button>
            </div>
          </div>
        </div>
        <div className="text-center pt-10 border-t border-white/5 text-[10px] tracking-widest text-slate-500 font-light">
          © 2024 AURA BY BUMIKAA. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
