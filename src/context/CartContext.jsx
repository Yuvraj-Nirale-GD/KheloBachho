import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const CART_KEY = 'gamevault_cart';

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch { return []; }
  });

  useEffect(() => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart]);

  const addToCart = (product, quantity = 1) => {
    if (!product.stock) return { ok: false, message: 'This product is out of stock.' };
    setCart(current => {
      const existing = current.find(item => item.id === product.id);
      return existing
        ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { ...product, quantity }];
    });
    return { ok: true, message: `${product.title} added to cart.` };
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart(current => current.map(item => item.id === id ? { ...item, quantity } : item));
  };
  const removeFromCart = id => setCart(current => current.filter(item => item.id !== id));
  const clearCart = () => setCart([]);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const hasDigitalItems = cart.some(item => item.format === 'digital');

  const value = useMemo(() => ({ cart, addToCart, updateQuantity, removeFromCart, clearCart, itemCount, subtotal, hasDigitalItems }), [cart, itemCount, subtotal, hasDigitalItems]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
