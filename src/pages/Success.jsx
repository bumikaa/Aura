import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/useCartStore';

export default function Success() {
  const { clearCart } = useCartStore();
  const navigate = useNavigate();

  useEffect(() => {
    // Clear cart upon successful order arrival
    clearCart();
  }, [clearCart]);

  return (
    <div className="h-screen flex items-center justify-center bg-obsidian">
      <div className="text-center space-y-8">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20,
            duration: 1.5
          }}
          className="relative inline-block"
        >
          {/* Royal Gold Rotating Ring */}
          <div className="absolute inset-0 border-2 border-gold rounded-full animate-spin-slow opacity-20" />
          <CheckCircle2 className="w-24 h-24 text-gold mx-auto" strokeWidth={1} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-4xl font-serif gold-gradient mb-4">Confirmed</h2>
          <p className="text-slate-400 font-light tracking-widest px-6">
            Your AURA essence is being prepared for transit.<br/>A concierge email will arrive shortly.
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={() => navigate('/home')}
          className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold border border-gold/30 px-8 py-3 rounded-full hover:bg-gold/10 transition-colors"
        >
          Back to Mansion
        </motion.button>
      </div>
    </div>
  );
}
