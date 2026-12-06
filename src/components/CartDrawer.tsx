import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { CheckoutFormDetails, useCart } from '../context/CartContext';
import { formatPrice } from '../data/menuData';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { DietSymbol } from './DietSymbol';
import { FoodImage } from './FoodImage';

interface CartDrawerProps {
  onBrowseMenu: () => void;
}

export function CartDrawer({ onBrowseMenu }: CartDrawerProps) {
  const {
    items,
    isCartOpen,
    totalItems,
    pricedSubtotal,
    hasUnpricedItems,
    updateQuantity,
    removeItem,
    clearCart,
    closeCart,
    buildWhatsAppOrderMessage,
  } = useCart();

  const [form, setForm] = useState<CheckoutFormDetails>({
    customerName: '',
    whatsappNumber: '',
    deliveryAddress: '',
    orderNotes: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [orderPrepared, setOrderPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isCartOpen) {
      setFormError(null);
      setOrderPrepared(false);
    }
  }, [isCartOpen]);

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const formattedMessage = buildWhatsAppOrderMessage(form);
  const whatsAppHref = buildWhatsAppUrl(formattedMessage);

  const validateForm = (): boolean => {
    if (!form.customerName.trim()) {
      setFormError('Please enter your name so we know who to address the order to.');
      return false;
    }
    const phoneDigits = form.whatsappNumber.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      setFormError('Please enter a valid 10-digit WhatsApp number.');
      return false;
    }
    if (!form.deliveryAddress.trim()) {
      setFormError('Please enter your delivery address in Meerut.');
      return false;
    }
    setFormError(null);
    return true;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setOrderPrepared(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard might be restricted in some iframes
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart and WhatsApp checkout"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#292522]/45 backdrop-blur-[2px]"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-[#FFFCF8] h-full flex flex-col shadow-2xl border-l border-[#432719]/10">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#432719]/10 bg-[#FFF4E8]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#432719]" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-[#432719]">
              Your Order{' '}
              <span className="text-sm font-medium text-[#292522]/65 tabular-nums">
                ({totalItems} {totalItems === 1 ? 'item' : 'items'})
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-[#432719] hover:bg-[#432719]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#FFF4E8] text-[#C85310] flex items-center justify-center mb-4">
              <ShoppingBag className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-xl text-[#432719] mb-2">
              Your cart is empty
            </h3>
            <p className="text-sm text-[#292522]/70 max-w-xs mb-6">
              Add burgers, crispy fries, Maggi, or cold coffee from our menu to start your WhatsApp
              order.
            </p>
            <button
              type="button"
              onClick={() => {
                closeCart();
                onBrowseMenu();
              }}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#F47B35] text-[#292522] font-bold text-sm hover:bg-[#e56b24] transition-colors cursor-pointer"
            >
              Browse Our Menu
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
            {/* Cart Items List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#292522]/55">
                  Selected Items
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#432719]/10"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#FFF4E8] shrink-0">
                    <FoodImage src={item.image} alt={item.name} label={item.name} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <DietSymbol diet={item.diet} showLabel={false} />
                      <h3 className="font-display font-bold text-sm text-[#292522] truncate">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs font-semibold text-[#432719] tabular-nums">
                      {item.price !== null
                        ? `₹${(item.price * item.quantity).toLocaleString('en-IN')}`
                        : formatPrice(item.price)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="inline-flex items-center rounded-lg bg-[#FFF4E8] border border-[#432719]/10 p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-7 h-7 flex items-center justify-center rounded-md text-[#432719] hover:bg-[#432719]/10 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[1.5rem] text-center text-xs font-bold text-[#432719] tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-7 h-7 flex items-center justify-center rounded-md text-[#432719] hover:bg-[#432719]/10 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-[#292522]/45 hover:text-[#B91C1C] hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Totals */}
            <div className="rounded-2xl bg-[#FFF4E8] border border-[#432719]/10 p-4 space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#292522]/80">
                <span>Subtotal</span>
                <span className="font-semibold tabular-nums">
                  {hasUnpricedItems
                    ? pricedSubtotal > 0
                      ? `₹${pricedSubtotal.toLocaleString('en-IN')} + placeholder`
                      : '₹[Price Placeholder]'
                    : `₹${pricedSubtotal.toLocaleString('en-IN')}`}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#292522]/80">
                <span>Delivery ({SITE_CONFIG.city})</span>
                <span className="text-xs font-medium text-[#292522]/65">
                  Confirmed on WhatsApp
                </span>
              </div>
              <div className="pt-2 border-t border-[#432719]/10 flex items-center justify-between font-display font-bold text-base text-[#432719]">
                <span>Order Total</span>
                <span className="tabular-nums">
                  {hasUnpricedItems
                    ? 'Confirmed via WhatsApp'
                    : `₹${pricedSubtotal.toLocaleString('en-IN')}`}
                </span>
              </div>
            </div>

            {/* WhatsApp Checkout Form */}
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <h3 className="font-display font-bold text-base text-[#432719]">
                Delivery Details for WhatsApp Order
              </h3>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-[#292522]/80 mb-1"
                >
                  Customer Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={form.customerName}
                  onChange={(e) => {
                    setOrderPrepared(false);
                    setForm((prev) => ({ ...prev, customerName: e.target.value }));
                  }}
                  placeholder="Enter your full name"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#432719]/15 text-sm text-[#292522] focus:outline-none focus:border-[#F47B35]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-whatsapp"
                  className="block text-xs font-semibold text-[#292522]/80 mb-1"
                >
                  WhatsApp Number *
                </label>
                <input
                  id="checkout-whatsapp"
                  type="tel"
                  value={form.whatsappNumber}
                  onChange={(e) => {
                    setOrderPrepared(false);
                    setForm((prev) => ({ ...prev, whatsappNumber: e.target.value }));
                  }}
                  placeholder="10-digit mobile number"
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#432719]/15 text-sm text-[#292522] tabular-nums focus:outline-none focus:border-[#F47B35]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold text-[#292522]/80 mb-1"
                >
                  Delivery Address (Meerut) *
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={form.deliveryAddress}
                  onChange={(e) => {
                    setOrderPrepared(false);
                    setForm((prev) => ({ ...prev, deliveryAddress: e.target.value }));
                  }}
                  placeholder="House/Flat No., Street, Locality & Landmark in Meerut"
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#432719]/15 text-sm text-[#292522] focus:outline-none focus:border-[#F47B35]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-xs font-semibold text-[#292522]/80 mb-1"
                >
                  Order Notes (Optional)
                </label>
                <input
                  id="checkout-notes"
                  type="text"
                  value={form.orderNotes}
                  onChange={(e) => {
                    setOrderPrepared(false);
                    setForm((prev) => ({ ...prev, orderNotes: e.target.value }));
                  }}
                  placeholder="Spice level, extra dip, gate instructions..."
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-[#432719]/15 text-sm text-[#292522] focus:outline-none focus:border-[#F47B35]"
                />
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-[#B91C1C] bg-red-50 border border-red-200 rounded-xl px-3 py-2"
                >
                  {formError}
                </p>
              )}

              {!orderPrepared ? (
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#F47B35] text-[#292522] font-bold text-sm hover:bg-[#e56b24] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Review & Send Order on WhatsApp</span>
                </button>
              ) : (
                <div className="rounded-2xl bg-[#FFF4E8] border border-[#432719]/15 p-4 space-y-3">
                  <p className="text-xs font-semibold text-[#15803D]">
                    Order summary ready — tap below to open WhatsApp
                  </p>
                  <pre className="text-xs text-[#292522]/85 whitespace-pre-wrap font-sans bg-white rounded-xl p-3 border border-[#432719]/10 max-h-40 overflow-y-auto">
                    {formattedMessage}
                  </pre>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <a
                      href={whatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#432719] text-[#FFFCF8] font-semibold text-sm hover:bg-[#593522] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-[#432719]/15 text-[#432719] font-semibold text-sm hover:bg-[#FFF4E8] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
