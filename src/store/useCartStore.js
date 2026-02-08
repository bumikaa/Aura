import { create } from 'zustand';

const useCartStore = create((set) => ({
  cart: [],
  addToCart: (product) => set((state) => {
    const existing = state.cart.find(c => c.id === product.id);
    if (existing) return state;
    return { cart: [...state.cart, product] };
  }),
  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(p => p.id !== productId)
  })),
  clearCart: () => set({ cart: [] }),
  getTotal: () => {
    const state = useCartStore.getState();
    return state.cart.reduce((acc, curr) => acc + curr.price, 0).toFixed(2);
  }
}));

export default useCartStore;
