import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  onContinueShopping: () => void;
}

export const CartView: React.FC<CartViewProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onContinueShopping
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');

  // Checkout Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.model.price * item.quantity, 0);
  const finalTotal = Math.max(0, subtotal - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    if (promoCode.trim().toUpperCase() === 'HERITAGE1946' || promoCode.trim().toUpperCase() === 'VESPA300') {
      setDiscount(300);
      setPromoSuccess('€300 Heritage Voucher Applied!');
    } else {
      setPromoError('Invalid code. Try "HERITAGE1946" for €300 off.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('success');
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 }
    });
    onClearCart();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="border-b border-gray-200 pb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#002147]">
            Vespa Order Portal
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#000a1e] mt-1">
            Your Selection Cart
          </h1>
        </div>

        <button
          onClick={onContinueShopping}
          className="text-xs font-semibold uppercase tracking-wider text-[#002147] hover:underline flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Continue Browsing
        </button>
      </div>

      {checkoutStep === 'success' ? (
        /* Order Success State */
        <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-xl text-center max-w-2xl mx-auto space-y-4">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
            <span className="material-symbols-outlined text-3xl">task_alt</span>
          </div>
          <h2 className="font-serif font-bold text-3xl text-gray-900">
            Order & Reserve Confirmed!
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed max-w-md mx-auto">
            Grazie, <strong className="text-gray-900">{fullName}</strong>! Your Vespa order has been placed into our Pontedera dispatch queue.
          </p>

          <div className="bg-gray-50 p-4 rounded-xl text-left border border-gray-200 text-xs text-gray-700 space-y-2 max-w-md mx-auto">
            <div className="flex justify-between">
              <span className="text-gray-500">Order Reference:</span>
              <span className="font-mono font-bold text-[#002147]">VESPA-2026-8819</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Delivery Address:</span>
              <span className="font-semibold">{address}, {city}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Dispatch Estimate:</span>
              <span className="font-semibold text-emerald-700">3-5 Business Days (Enclosed)</span>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            A copy of your official invoice and tracking link have been sent to {email}.
          </p>

          <button
            onClick={onContinueShopping}
            className="px-8 py-3 bg-[#002147] text-white rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors shadow"
          >
            Back to Showroom
          </button>
        </div>
      ) : cart.length === 0 ? (
        /* Empty Cart State */
        <div className="bg-white rounded-3xl p-16 text-center border border-gray-200 shadow-sm space-y-4">
          <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-3xl">shopping_bag</span>
          </div>
          <h2 className="font-serif font-bold text-2xl text-gray-800">
            Your Selection Cart is Empty
          </h2>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Explore our Vespa catalog to select your favorite Primavera, GTS, Sprint, or Elettrica model.
          </p>
          <button
            onClick={onContinueShopping}
            className="px-6 py-3 bg-[#002147] text-white rounded-xl text-xs font-semibold uppercase tracking-widest hover:bg-black transition-colors"
          >
            Browse Vespa Catalog
          </button>
        </div>
      ) : (
        /* Active Cart & Checkout Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Cart Items List */}
          <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-xl text-[#000a1e] pb-3 border-b border-gray-100">
              Selected Models ({cart.reduce((a, b) => a + b.quantity, 0)})
            </h3>

            <div className="divide-y divide-gray-100">
              {cart.map((item, idx) => (
                <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.model.image}
                      alt={item.model.name}
                      className="w-20 h-20 object-contain bg-gray-50 rounded-xl p-1 border border-gray-100"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-base text-[#000a1e]">
                        {item.model.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                        Finish: <strong className="text-gray-800">{item.selectedColor}</strong>
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {item.model.cc}cc Engine • Monocoque Frame
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50">
                      <button
                        onClick={() => onUpdateQuantity(idx, Math.max(1, item.quantity - 1))}
                        className="px-2.5 py-1 text-gray-600 hover:bg-gray-200 text-xs font-bold"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-bold text-gray-800">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                        className="px-2.5 py-1 text-gray-600 hover:bg-gray-200 text-xs font-bold"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <span className="font-serif font-bold text-base text-[#002147] min-w-[90px] text-right">
                      €{(item.model.price * item.quantity).toLocaleString()}
                    </span>

                    {/* Remove Item */}
                    <button
                      onClick={() => onRemoveItem(idx)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove item"
                    >
                      <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Summary & Checkout Panel */}
          <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="font-serif font-bold text-xl text-[#000a1e] pb-3 border-b border-gray-100">
              Order Summary
            </h3>

            {/* Price Calculations */}
            <div className="space-y-3 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-gray-800">€{subtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between">
                <span>Enclosed White-Glove Delivery</span>
                <span className="font-bold text-emerald-700">FREE</span>
              </div>

              <div className="flex justify-between">
                <span>Italian VAT (22% included)</span>
                <span className="font-semibold text-gray-500">Included</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold bg-emerald-50 p-2 rounded">
                  <span>Voucher Discount</span>
                  <span>- €{discount}</span>
                </div>
              )}

              <div className="pt-3 border-t border-gray-200 flex justify-between items-baseline">
                <span className="font-serif font-bold text-base text-[#000a1e]">Total Amount</span>
                <span className="font-serif font-bold text-2xl text-[#002147]">
                  €{finalTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="space-y-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                Have a Heritage Voucher?
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="e.g. HERITAGE1946"
                  className="flex-1 px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs focus:ring-2 focus:ring-[#002147] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[11px] text-red-600">{promoError}</p>}
              {promoSuccess && <p className="text-[11px] text-emerald-700 font-semibold">{promoSuccess}</p>}
            </form>

            {/* Checkout / Form Toggle */}
            {checkoutStep === 'cart' ? (
              <button
                onClick={() => setCheckoutStep('checkout')}
                className="w-full py-3.5 bg-[#002147] text-white rounded-xl text-xs font-semibold uppercase tracking-widest hover:bg-black transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">lock</span>
                Proceed to Checkout
              </button>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-3 pt-2 border-t border-gray-200 animate-fadeIn">
                <h4 className="font-serif font-bold text-sm text-[#000a1e]">
                  Delivery Address Details
                </h4>

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  required
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs focus:outline-none"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  required
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs focus:outline-none"
                />

                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Shipping Address"
                  required
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs focus:outline-none"
                />

                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City & Country"
                  required
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs focus:outline-none"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 bg-emerald-700 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-emerald-800 transition-colors shadow-md flex items-center justify-center gap-2 mt-2"
                >
                  <span className="material-symbols-outlined text-base">check_circle</span>
                  Confirm Reserve & Purchase
                </button>
              </form>
            )}

          </div>

        </div>
      )}

    </div>
  );
};
