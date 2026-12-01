import React, { createContext, useContext, useState, useEffect } from 'react';
import { validatePromoCode } from '../services/api';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('ak_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState(null);
  const [promoError, setPromoError] = useState(null);
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const [notification, setNotification] = useState(null);

  // Synchronize cart with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ak_cart_v1', JSON.stringify(cartItems));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [cartItems]);

  // Dismiss notification automatically
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (msg, type = 'success') => {
    setNotification({ message: msg, type, id: Date.now() });
  };

  const addToCart = (product, size, colorway, quantity = 1) => {
    const activeColorway = colorway || product.colorways[0];
    const activeSize = size || product.sizes[0] || 'Standard';

    setCartItems(prev => {
      const existingIdx = prev.findIndex(
        item => item.id === product.id && item.size === activeSize && item.colorway === activeColorway.name
      );

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      } else {
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            subtitle: product.subtitle,
            price: product.price,
            size: activeSize,
            colorway: activeColorway.name,
            colorwayHex: activeColorway.hex,
            image: activeColorway.angles[0]?.url,
            quantity,
          },
        ];
      }
    });

    showNotification(`Added ${product.name} [${activeSize}] to Bag`);
    setIsCartOpen(true);
  };

  const updateQuantity = (itemId, size, colorway, newQty) => {
    if (newQty < 1) {
      removeFromCart(itemId, size, colorway);
      return;
    }
    setCartItems(prev =>
      prev.map(item => {
        if (item.id === itemId && item.size === size && item.colorway === colorway) {
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (itemId, size, colorway) => {
    setCartItems(prev =>
      prev.filter(
        item => !(item.id === itemId && item.size === size && item.colorway === colorway)
      )
    );
    showNotification('Item removed from Bag', 'info');
  };

  const clearCart = () => {
    setCartItems([]);
    setPromoCode(null);
  };

  // Recalculate totals
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Free shipping threshold ($250)
  const FREE_SHIPPING_THRESHOLD = 250;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || Boolean(promoCode?.freeShipping);
  const shippingAmount = isFreeShipping || subtotal === 0 ? 0 : 25;
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  // Calculate promo discount
  let discountAmount = 0;
  if (promoCode) {
    if (promoCode.discountType === 'percentage') {
      discountAmount = (subtotal * promoCode.discountValue) / 100;
    } else if (promoCode.discountType === 'fixed') {
      discountAmount = Math.min(promoCode.discountValue, subtotal);
    }
  }

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = Number((taxableAmount * 0.0825).toFixed(2));
  const total = Number((taxableAmount + taxAmount + shippingAmount).toFixed(2));

  const applyPromo = async (codeString) => {
    setIsApplyingPromo(true);
    setPromoError(null);
    try {
      const data = await validatePromoCode(codeString, subtotal);
      setPromoCode(data);
      showNotification(`Promo code ${data.code} applied! (-$${data.discountAmount || ((subtotal * data.discountValue)/100).toFixed(2)})`);
      return { success: true, data };
    } catch (err) {
      setPromoError(err.message);
      showNotification(err.message, 'error');
      return { success: false, error: err.message };
    } finally {
      setIsApplyingPromo(false);
    }
  };

  const removePromo = () => {
    setPromoCode(null);
    setPromoError(null);
    showNotification('Promotional code removed', 'info');
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        toggleCart: () => setIsCartOpen(prev => !prev),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItemCount,
        subtotal,
        discountAmount,
        taxAmount,
        shippingAmount,
        isFreeShipping,
        freeShippingProgress,
        amountToFreeShipping,
        total,
        promoCode,
        promoError,
        isApplyingPromo,
        applyPromo,
        removePromo,
        notification,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
