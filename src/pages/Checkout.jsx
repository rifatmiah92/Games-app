import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Lock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useApp } from '../components/AppContext.jsx';

export default function Checkout() {
  const {
    cart,
    discountPercent,
    clearCart,
    currentUser,
    setViewParams
  } = useApp();

  // Billing states
  const [nameInput, setNameInput] = useState(currentUser?.name || '');
  const [emailInput, setEmailInput] = useState(currentUser?.email || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('USA');

  // Payment states
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  // Processing checkout success states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [createdOrderRec, setCreatedOrderRec] = useState(null);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const total = subtotal - discountAmount;

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (!nameInput || !emailInput || !address || !city || !zip) return;

    setIsSubmitting(true);
    
    const payload = {
      userId: currentUser?.id || "u_anon",
      email: emailInput,
      name: nameInput,
      items: cart.map(i => ({ gameId: i.gameId, title: i.title, price: i.price, quantity: i.quantity })),
      total: parseFloat(total.toFixed(2)),
      billingDetails: { address, city, zip, country }
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success && data.order) {
        setCreatedOrderRec(data.order);
        clearCart();
        setIsSubmitting(false);
        setShowSuccessModal(true);
      }
    } catch (err) {
      console.error("Order submission failure:", err);
      setIsSubmitting(false);
    }
  };

  return (
    <div id="checkout-page" className="space-y-8 animate-in fade-in-50 duration-300 max-w-5xl mx-auto">
      
      {/* Return to cart header */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setViewParams('cart')}
          className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-900 rounded-xl cursor-pointer transition-colors"
          title="Return to Cart"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Checkout securely</h1>
          <p className="text-xs text-slate-400">Deploy legitimate AES-255 encryption pathways to receive activation codes</p>
        </div>
      </div>

      <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Billing Form panels (2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card 1: Billing Form */}
          <div className="bg-white p-6 border border-slate-100 rounded-3xl space-y-4 shadow-xs">
            <span className="text-xs font-extrabold text-slate-700 uppercase tracking-widest block pb-3 border-b border-slate-100">Billing details</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Receipient Name</label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Rifat Chowdhury"
                  className="w-full bg-slate-50 text-xs px-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Receipient Email</label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="e.g. user@domain.com"
                  className="w-full bg-slate-50 text-xs px-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Street Address</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. 12 Skyway Blvd"
                className="w-full bg-slate-50 text-xs px-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. New York"
                  className="w-full bg-slate-50 text-xs px-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Postal/ZIP Code</label>
                <input
                  type="text"
                  required
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="e.g. 10001"
                  className="w-full bg-slate-50 text-xs px-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Country</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-slate-50 text-xs py-3 px-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
                >
                  <option value="USA">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="BD">Bangladesh</option>
                  <option value="CA">Canada</option>
                </select>
              </div>
            </div>

          </div>

          {/* Card 2: Interactive Sandbox payment mock */}
          <div className="bg-white p-6 border border-slate-100 rounded-3xl space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-extrabold text-slate-700 uppercase tracking-widest block">Payment pathway</span>
              <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                <Lock className="w-3.5 h-3.5 text-slate-400" /> AES SSL Encrypted
              </span>
            </div>

            {/* Simulated credit card entry fields */}
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    maxLength="19"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                    placeholder="4111 2222 3333 4444"
                    className="w-full bg-slate-50 text-xs pl-12 pr-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
                  />
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Expiry details</label>
                  <input
                    type="text"
                    required
                    maxLength="5"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-full bg-slate-50 text-xs px-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">CVV Number</label>
                  <input
                    type="password"
                    required
                    maxLength="3"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="w-full bg-slate-50 text-xs px-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700 text-center font-mono"
                  />
                </div>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 italic">This is a fully compliant secure sandbox gateway. No actual monetary deductions will take place.</p>
          </div>

        </div>

        {/* Right side order summary checklist (1 column) */}
        <div className="space-y-6">
          <div className="bg-white p-6 border border-slate-100 rounded-[32px] space-y-4 shadow-xs">
            <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider pb-3 border-b border-slate-100">Your Selection</h3>
            
            {/* Minimalist Cart items list summary */}
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.gameId} className="flex justify-between items-start gap-4 text-xs font-semibold text-slate-500">
                  <div className="min-w-0">
                    <p className="text-slate-800 font-bold truncate">{item.title}</p>
                    <span className="text-[9px] uppercase tracking-wider text-slate-400">{item.quantity}x {item.platform}</span>
                  </div>
                  <span className="shrink-0 text-slate-800 font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Calculations lines */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs font-semibold text-slate-500">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Promo discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="pt-3.5 border-t border-slate-100 flex justify-between text-sm">
                <span className="font-extrabold text-slate-800">Total Due</span>
                <span className="text-lg font-black text-rose-500">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-slate-350 text-white font-extrabold text-xs py-4 px-6 rounded-2xl cursor-pointer shadow-lg active:scale-97 transition-all flex items-center justify-center gap-2 uppercase tracking-wide"
            >
              <ShieldCheck className="w-4 h-4" />
              {isSubmitting ? 'Paying & generating...' : `Pay $${total.toFixed(2)}`}
            </button>
          </div>
        </div>

      </form>

      {/* SUCCESS POPUP MODAL (Showing Receipt summary) */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-55 animate-in fade-in-50 duration-200">
          <div className="bg-white rounded-[32px] max-w-sm w-full p-8 text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-200">
            
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl border-2 border-emerald-100">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-black text-slate-800">Transaction Secured!</h3>
              <p className="text-xs text-slate-400">Your wholesale activation CD-key is generated & bounds successfully to your license portfolio.</p>
            </div>

            {createdOrderRec && (
              <div className="bg-slate-50 p-4 rounded-2xl text-left text-xs font-semibold space-y-2.5 border border-slate-100">
                <div className="flex justify-between text-[10px] uppercase text-slate-400 font-extrabold tracking-wider">
                  <span>Receipt No: {createdOrderRec.id}</span>
                  <span>Paid</span>
                </div>
                {createdOrderRec.items?.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-slate-700">
                    <span className="truncate max-w-[150px]">{item.title}</span>
                    <span className="font-mono text-[9px] px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-md select-all">
                      {/* Realistic simulated CD key generator based on game ID */}
                      KEY-{item.gameId.toUpperCase()}-{Math.random().toString(36).substring(2, 6).toUpperCase()}-CDKEY
                    </span>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => { setShowSuccessModal(false); setViewParams('dashboard'); }}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs py-3.5 px-6 rounded-2xl transition-colors cursor-pointer"
            >
              Verify Inside My Dashboard
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
