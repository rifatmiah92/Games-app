import React, { useState } from 'react';
import { Trash2, Plus, Minus, ArrowLeft, Tag, ShieldCheck, Ticket } from 'lucide-react';
import { useApp } from '../components/AppContext.jsx';

export default function Cart() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    applyPromoCode,
    appliedPromo,
    discountPercent,
    setViewParams,
    games
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const total = subtotal - discountAmount;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyPromoCode(couponInput);
    setCouponMsg(res.message);
    setCouponInput('');
  };

  return (
    <div id="cart-page" className="space-y-8 animate-in fade-in-50 duration-300">
      
      {/* Overview Head */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setViewParams('home')}
          className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-900 rounded-xl cursor-pointer transition-colors"
          title="Back to Shop"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Your Cart</h1>
          <p className="text-xs text-slate-400">Review your key selections prior to launching direct activation code generation</p>
        </div>
      </div>

      {cart.length === 0 ? (
        /* Empty view */
        <div className="py-24 text-center bg-white border border-slate-100 rounded-[32px] space-y-4">
          <span className="text-5xl block animate-bounce">🛒</span>
          <h3 className="text-base font-black text-slate-700">Your shopping cart is currently empty</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">None of our dynamic physical/digital key products have been seeded into your session catalog yet.</p>
          <button
            onClick={() => setViewParams('explore')}
            className="inline-flex bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-3.5 rounded-full hover:scale-105 active:scale-95 cursor-pointer shadow-md transition-all uppercase"
          >
            Start Exploring Games
          </button>
        </div>
      ) : (
        /* Populated items panel split */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Cart items list (2 columns) */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => {
              const matchedGame = games?.find(g => g.id === item.gameId);
              const imageUrl = matchedGame?.image || item.image;

              return (
                <div
                  key={item.gameId}
                  className="bg-white border border-slate-100 p-5 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-lg hover:shadow-slate-100/50 transition-shadow duration-300"
                >
                  {/* Visual cover miniature */}
                  <div className="flex items-center gap-4">
                    {imageUrl ? (
                      <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-slate-100 shadow-xs">
                        <img
                          src={imageUrl}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center shrink-0 text-white font-black text-lg select-none">
                        🔑
                      </div>
                    )}
                    <div className="space-y-0.5">
                      <h3
                        onClick={() => setViewParams('product-details', item.gameId)}
                        className="text-xs font-black text-slate-800 hover:text-indigo-600 cursor-pointer transition-colors"
                      >
                        {item.title}
                      </h3>
                      <span className="text-[10px] uppercase font-bold text-slate-400">{item.platform} Activation</span>
                      <span className="text-xs font-black text-rose-500 block sm:hidden">${item.price.toFixed(2)}</span>
                    </div>
                  </div>

                {/* Inline Quantity triggers / updates */}
                <div className="flex items-center justify-between sm:justify-start gap-6">
                  
                  <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                    <button
                      onClick={() => updateCartQty(item.gameId, item.quantity - 1)}
                      className="p-1 text-slate-400 hover:text-slate-800 hover:bg-white rounded-lg transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-black text-slate-800 px-2 select-none min-w-[20px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQty(item.gameId, item.quantity + 1)}
                      className="p-1 text-slate-400 hover:text-slate-800 hover:bg-white rounded-lg transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-sm font-black text-slate-800 hidden sm:inline min-w-[70px] text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.gameId)}
                    className="p-2 bg-slate-50 hover:bg-rose-50 border border-slate-150-inner hover:border-transparent text-slate-400 hover:text-rose-500 rounded-xl transition-all cursor-pointer active:scale-95"
                    title="Remove item"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </button>

                </div>

              </div>
            );
          })}
          </div>

          {/* Checkout pricing sum list (1 column) */}
          <div className="space-y-6">
            
            {/* Promo Codes Application Field */}
            <div className="bg-white p-6 border border-slate-100 rounded-3xl space-y-4 shadow-sm">
              <span className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700 uppercase tracking-widest">
                <Ticket className="w-4.5 h-4.5 text-slate-400" /> Apply Coupon
              </span>
              
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="e.g. GAMER20"
                  className="flex-1 bg-slate-50 text-xs px-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold uppercase text-slate-800"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-[11px] uppercase px-4 py-2.5 rounded-xl cursor-pointer active:scale-95 transition-all"
                >
                  Apply
                </button>
              </form>

              {couponMsg && (
                <p className={`text-[11px] font-bold ${appliedPromo ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {couponMsg}
                </p>
              )}

              {appliedPromo && (
                <div className="flex items-center justify-between text-xs bg-emerald-50 border border-emerald-100 text-emerald-800 px-3 py-2 rounded-xl">
                  <span className="font-extrabold">{appliedPromo} active</span>
                  <span>-20% off</span>
                </div>
              )}
            </div>

            {/* Calculations Box */}
            <div className="bg-white p-6 border border-slate-100 rounded-[32px] space-y-5 shadow-inner shadow-slate-50">
              <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100">Order Summary</h3>
              
              <div className="space-y-3.5 text-xs font-semibold text-slate-500">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="text-slate-800 font-bold">${subtotal.toFixed(2)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex items-center justify-between text-emerald-600">
                    <span>Discount ({discountPercent}%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span>Merchant Processing</span>
                  <span className="text-emerald-500 text-[10px] uppercase font-bold">Free</span>
                </div>
                <div className="pt-3.5 border-t border-slate-105-inner flex items-center justify-between text-sm">
                  <span className="font-extrabold text-slate-800">Total Bill</span>
                  <span className="text-lg font-black text-rose-500">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Secure transaction warranty */}
              <div className="flex gap-2.5 text-[10px] text-slate-400 bg-slate-50/50 p-3 rounded-2xl">
                <ShieldCheck className="w-5 h-5 text-indigo-500 shrink-0" />
                <p>Secured via AES-256 standard bank level gateways. Licenced original keys bound globally to official distributors.</p>
              </div>

              <button
                onClick={() => setViewParams('checkout')}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs py-4 px-6 rounded-2xl cursor-pointer shadow-lg shadow-orange-100 active:scale-97 transition-all flex items-center justify-center gap-2 tracking-normal leading-none uppercase"
              >
                Proceed to Checkout
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
