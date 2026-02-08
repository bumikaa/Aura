import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useCartStore from '../store/useCartStore';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { cart } = useCartStore();
  const location = useLocation();

  if (location.pathname === '/') return null;

  return (
    <nav className="fixed top-0 w-full z-50 glass-morphism border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/home" className="text-2xl font-serif tracking-[0.2em] gold-gradient font-bold">
          AURA
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-12 text-sm uppercase tracking-widest font-light">
          <Link to="/home" className="hover:text-gold transition-colors">Home</Link>
          <Link to="/shop/men" className="hover:text-gold transition-colors">Men</Link>
          <Link to="/shop/women" className="hover:text-gold transition-colors">Women</Link>
          <Link to="/about" className="hover:text-gold transition-colors">Heritage</Link>
        </div>

        <div className="flex items-center space-x-6">
          <Link to="/checkout" className="relative group">
            <ShoppingBag className="w-6 h-6 group-hover:text-gold transition-colors" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-obsidian text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full bg-obsidian border-b border-gold/10 p-8 flex flex-col space-y-6 text-center uppercase tracking-widest font-light"
          >
            <Link to="/home" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/shop/men" onClick={() => setIsOpen(false)}>Men</Link>
            <Link to="/shop/women" onClick={() => setIsOpen(false)}>Women</Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>Heritage</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
