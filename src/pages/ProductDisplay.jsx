import React from 'react';
import { useParams } from 'react-router-dom';
import { MEN_COLLECTION, WOMEN_COLLECTION } from '../config/products';
import { motion } from 'framer-motion';
import useCartStore from '../store/useCartStore';
import Footer from '../components/Footer';

export default function ProductDisplay() {
  const { gender } = useParams();
  const products = gender === 'men' ? MEN_COLLECTION : WOMEN_COLLECTION;
  const { addToCart, cart } = useCartStore();

  return (
    <div className="pt-32 min-h-screen flex flex-col">
      <div className="max-w-7xl mx-auto px-6 w-full flex-1">
        <div className="mb-16">
          <h2 className="text-4xl font-serif uppercase tracking-widest text-center gold-gradient mb-2">
            {gender === 'men' ? 'The Emerald Collection' : 'The Rose Gold Collection'}
          </h2>
          <p className="text-center text-slate-500 text-sm tracking-widest uppercase">
            Curated selection of prestige scents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
          {products.map((product) => {
            const isAdded = cart.some(p => p.id === product.id);
            return (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10 }}
                className="glass-morphism rounded-2xl overflow-hidden group"
              >
                <div className="h-80 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-serif text-white mb-2 tracking-wide">{product.name}</h3>
                  <p className="text-gold/60 text-[10px] uppercase tracking-widest mb-4">{product.notes}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-light text-slate-300">${product.price.toFixed(2)}</span>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={isAdded}
                      className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${
                        isAdded 
                        ? 'bg-transparent border border-gold/40 text-gold/40' 
                        : 'bg-gold text-obsidian hover:bg-gold-light'
                      }`}
                    >
                      {isAdded ? 'Added!' : 'Add to Bag'}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
}
