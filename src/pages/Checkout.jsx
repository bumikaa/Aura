import React, { useState } from 'react';
import useCartStore from '../store/useCartStore';
import { Trash2, ShieldCheck, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

export default function Checkout() {
  const { cart, removeFromCart, getTotal } = useCartStore();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handlePurchase = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate payment encryption
    setTimeout(() => {
      navigate('/success');
      setLoading(false);
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="pt-40 text-center min-h-screen">
        <h2 className="text-3xl font-serif text-slate-400 mb-8">Your bag is as light as air.</h2>
        <button 
          onClick={() => navigate('/home')}
          className="text-gold uppercase tracking-widest text-xs border-b border-gold pb-2"
        >
          Explore Collections
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 min-h-screen flex flex-col">
      <div className="max-w-7xl mx-auto px-6 w-full flex-1 mb-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Order Summary */}
          <div>
            <h2 className="text-2xl font-serif mb-8 text-white uppercase tracking-widest">The Selection</h2>
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-6 glass-morphism p-4 rounded-xl items-center">
                  <img src={item.image} className="w-20 h-20 object-cover rounded-lg" alt={item.name} />
                  <div className="flex-1">
                    <h4 className="text-white font-serif">{item.name}</h4>
                    <p className="text-gold text-xs">${item.price.toFixed(2)}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-500 hover:text-red-400 p-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-8 border-t border-gold/10">
              <div className="flex justify-between text-slate-400 text-sm mb-4">
                <span>Subtotal</span>
                <span>${getTotal()}</span>
              </div>
              <div className="flex justify-between text-slate-400 text-sm mb-6">
                <span>Priority Shipping</span>
                <span className="text-gold uppercase text-[10px] tracking-widest">Complimentary</span>
              </div>
              <div className="flex justify-between text-white text-xl font-serif">
                <span>Total</span>
                <span>${getTotal()}</span>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="glass-morphism p-10 rounded-3xl border-gold-border-glow">
            <div className="flex items-center gap-3 mb-8 text-gold">
              <Lock className="w-5 h-5" />
              <span className="uppercase tracking-[0.2em] text-xs font-bold">Secure Checkout</span>
            </div>

            <form onSubmit={handlePurchase} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 px-1">Cardholder Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-black/40 border border-gold/20 rounded-lg p-4 focus:outline-none focus:border-gold transition-colors text-white"
                  placeholder="EX: MAXIMILIAN SCHOLZ"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 px-1">Card Details</label>
                <div className="relative">
                  <input 
                    required
                    type="text" 
                    className="w-full bg-black/40 border border-gold/20 rounded-lg p-4 focus:outline-none focus:border-gold transition-colors text-white"
                    placeholder="0000 0000 0000 0000"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                    <ShieldCheck className="w-5 h-5 text-gold/40" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-slate-500 px-1">Expiry</label>
                    <input required type="text" className="w-full bg-black/40 border border-gold/20 rounded-lg p-4 text-white focus:outline-none focus:border-gold" placeholder="MM/YY" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-slate-500 px-1">CVV</label>
                    <input required type="text" className="w-full bg-black/40 border border-gold/20 rounded-lg p-4 text-white focus:outline-none focus:border-gold" placeholder="***" />
                </div>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-gold py-5 rounded-lg text-obsidian font-bold uppercase tracking-[0.3em] text-xs mt-8 hover:bg-gold-light transition-all disabled:opacity-50"
              >
                {loading ? 'Encrypting Connection...' : `Finalize Acquisition — $${getTotal()}`}
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
