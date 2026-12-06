import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DietType, formatPrice, MenuItem } from '../data/menuData';
import { SITE_CONFIG } from '../data/siteConfig';

export interface CartItem {
  id: string;
  name: string;
  category: string;
  diet: DietType;
  price: number | null;
  image: string;
  quantity: number;
}

export interface CheckoutFormDetails {
  customerName: string;
  whatsappNumber: string;
  deliveryAddress: string;
  orderNotes: string;
}

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  lastAddedName: string | null;
  totalItems: number;
  pricedSubtotal: number;
  hasUnpricedItems: boolean;
  addItem: (item: MenuItem) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getItemQuantity: (id: string) => number;
  buildWhatsAppOrderMessage: (details: CheckoutFormDetails) => string;
}

const STORAGE_KEY = 'baby_bistro_cart_v2';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read issues
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write issues
    }
  }, [items]);

  useEffect(() => {
    if (!lastAddedName) return;
    const timer = window.setTimeout(() => setLastAddedName(null), 2200);
    return () => window.clearTimeout(timer);
  }, [lastAddedName]);

  const addItem = (item: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          category: item.category,
          diet: item.diet,
          price: item.price,
          image: item.image,
          quantity: 1,
        },
      ];
    });
    setLastAddedName(item.name);
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((entry) => entry.id !== id));
  };

  const clearCart = () => setItems([]);
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const getItemQuantity = (id: string) => {
    const found = items.find((entry) => entry.id === id);
    return found ? found.quantity : 0;
  };

  const { totalItems, pricedSubtotal, hasUnpricedItems } = useMemo(() => {
    let count = 0;
    let sum = 0;
    let unpriced = false;

    for (const item of items) {
      count += item.quantity;
      if (item.price === null || Number.isNaN(item.price)) {
        unpriced = true;
      } else {
        sum += item.price * item.quantity;
      }
    }

    return {
      totalItems: count,
      pricedSubtotal: sum,
      hasUnpricedItems: unpriced,
    };
  }, [items]);

  const buildWhatsAppOrderMessage = (details: CheckoutFormDetails) => {
    const lines: string[] = [
      `*New Order — ${SITE_CONFIG.brandName}*`,
      `_${SITE_CONFIG.city}_`,
      '',
      '*Order Summary:*',
    ];

    items.forEach((item, index) => {
      const unitLabel = formatPrice(item.price);
      const lineTotal =
        item.price !== null
          ? `₹${(item.price * item.quantity).toLocaleString('en-IN')}`
          : unitLabel;
      lines.push(`${index + 1}. ${item.name} × ${item.quantity} (${lineTotal})`);
    });

    lines.push('');
    if (hasUnpricedItems) {
      lines.push(
        `*Subtotal:* ${
          pricedSubtotal > 0
            ? `₹${pricedSubtotal.toLocaleString('en-IN')} + placeholder items`
            : 'To be confirmed by kitchen'
        }`
      );
      lines.push('*Order Total:* To be confirmed on WhatsApp');
    } else {
      lines.push(`*Subtotal:* ₹${pricedSubtotal.toLocaleString('en-IN')}`);
      lines.push(`*Order Total:* ₹${pricedSubtotal.toLocaleString('en-IN')}`);
    }

    lines.push('');
    lines.push('*Customer Details:*');
    lines.push(`• Name: ${details.customerName.trim() || 'Not provided'}`);
    lines.push(`• WhatsApp: ${details.whatsappNumber.trim() || 'Not provided'}`);
    lines.push(`• Delivery Address: ${details.deliveryAddress.trim() || 'Not provided'}`);
    if (details.orderNotes.trim()) {
      lines.push(`• Order Notes: ${details.orderNotes.trim()}`);
    }

    lines.push('');
    lines.push('Please confirm my order and delivery time. Thank you!');

    return lines.join('\n');
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        lastAddedName,
        totalItems,
        pricedSubtotal,
        hasUnpricedItems,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        openCart,
        closeCart,
        getItemQuantity,
        buildWhatsAppOrderMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
