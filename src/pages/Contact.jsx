import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles, MessageCircle, HelpCircle, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message, phone })
      });
      const data = await res.json();
      if (data.success) {
        setSubmitting(false);
        setShowSuccess(true);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setPhone('');
        setTimeout(() => setShowSuccess(false), 8000);
      }
    } catch (err) {
      console.error(err);
      setSubmitting(false);
    }
  };

  return (
    <div id="contact-page" className="max-w-5xl mx-auto py-8 sm:py-12 p-6 sm:p-10 rounded-[36px] bg-gradient-to-tr from-indigo-50/60 via-purple-50/50 to-pink-50/70 border-2 border-indigo-100 shadow-xl relative overflow-hidden animate-in fade-in duration-500">
      
      {/* Absolute floating ambient blobs */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-pink-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-450/10 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Dynamic Header Frame with Accent Glow */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-12 text-center space-y-4 mb-12 shadow-xl border border-slate-800">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 opacity-20 blur-xl"></div>
        <div className="relative z-10 space-y-2">
          <span className="inline-flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">
            <Sparkles className="w-3 h-3 text-pink-400 animate-pulse" /> Direct Priority Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Connect With Executives
          </h1>
          <p className="text-xs sm:text-sm text-indigo-200/80 max-w-lg mx-auto font-medium">
            Contact us for prompt assistance with high-security CD-keys, digital claims, account clearing, or general gaming queries.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Column (5 cols) - Contact Links and FAQ */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Contacts Deck - Beautifully Styled matching light nebula theme */}
          <div className="bg-gradient-to-tr from-indigo-50/90 via-purple-50/75 to-pink-50/85 border-2 border-indigo-200 p-6 sm:p-8 rounded-[32px] space-y-8 shadow-xl relative overflow-hidden text-slate-800">
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-450/15 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10">
              <span className="text-[10px] uppercase tracking-widest font-black text-indigo-700 block mb-1">Official Channels</span>
              <h3 className="text-base font-black tracking-tight text-slate-950 uppercase">
                Direct Core Links
              </h3>
              <p className="text-xs text-slate-600 mt-1 font-semibold">Touch base directly with our executive office for priority query responses.</p>
            </div>
            
            <div className="space-y-4 font-semibold relative z-10">
              
              {/* Mail Box - Vibrant Neon Pink / Indigo Theme, Light Base */}
              <a 
                href="mailto:hrrifat92@gmail.com" 
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/80 border-2 border-pink-500/25 hover:border-pink-550 hover:bg-white hover:shadow-lg hover:shadow-pink-500/10 transition-all duration-300"
                id="email-link"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-pink-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 shadow-md shadow-pink-500/20">
                  <Mail className="w-5.5 h-5.5 text-white animate-pulse" />
                </div>
                <div className="min-w-0">
                  <span className="text-[9px] text-pink-650 block font-black uppercase tracking-widest leading-none mb-1">Email Communication</span>
                  <p className="text-xs text-slate-900 group-hover:text-pink-600 transition-colors font-black truncate">hrrifat92@gmail.com</p>
                </div>
              </a>

              {/* Phone Box - Cyberpunk Electric Cyan / Teal Theme, Light Base */}
              <a 
                href="tel:+8801314078510" 
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/80 border-2 border-cyan-500/25 hover:border-cyan-500 hover:bg-white hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300"
                id="phone-link"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 shadow-md shadow-cyan-500/20">
                  <Phone className="w-5.5 h-5.5 text-white" />
                </div>
                <div>
                  <span className="text-[9px] text-cyan-600 block font-black uppercase tracking-widest leading-none mb-1">Direct Hotline</span>
                  <p className="text-xs text-slate-900 group-hover:text-cyan-600 transition-colors font-black">+880 1314-078510</p>
                </div>
              </a>

              {/* Map Box - Emerald Mint Theme, Light Base */}
              <div 
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white/80 border-2 border-emerald-500/25 hover:border-emerald-500 hover:bg-white hover:shadow-lg hover:shadow-emerald-555/10 transition-all duration-300"
                id="location-info"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-500/20">
                  <MapPin className="w-5.5 h-5.5 text-white" />
                </div>
                <div>
                  <span className="text-[9px] text-emerald-600 block font-black uppercase tracking-widest leading-none mb-1">Hinges Headquarters</span>
                  <p className="text-xs text-slate-900 font-black">Narayanganj, Bangladesh</p>
                </div>
              </div>

            </div>
          </div>

          {/* Quick FAQ Helper Frame - Light Nebula Theme */}
          <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-tr from-indigo-50/90 via-purple-50/75 to-pink-50/85 border-2 border-indigo-200 p-6 text-slate-800 shadow-xl space-y-4">
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-400/10 rounded-full blur-2xl"></div>
            
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-tr from-indigo-600 via-purple-650 to-pink-600 rounded-lg shadow-sm">
                <HelpCircle className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">Frequently Asked Questions</h4>
            </div>

            <div className="space-y-3.5 text-[11px] font-medium text-slate-700">
              <div className="space-y-1">
                <strong className="text-indigo-950 block font-extrabold font-sans">How long does activation delivery take?</strong>
                <p className="text-slate-600 leading-relaxed font-semibold">Instantly! Keys are automatically cleared & sent straight to your transaction orders dashboard under 3 seconds.</p>
              </div>
              <div className="space-y-1 pt-2 border-t border-indigo-100">
                <strong className="text-indigo-950 block font-extrabold font-sans">Are these products valid globally?</strong>
                <p className="text-slate-600 leading-relaxed font-semibold">Yes, unless specified under the region labels in our digital catalog files.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (7 cols) - Beautiful Light Nebula Form */}
        <div className="lg:col-span-7">
          <div className="bg-gradient-to-tr from-indigo-50/90 via-purple-50/75 to-pink-50/85 p-6 sm:p-8 rounded-[32px] border-2 border-indigo-200 space-y-8 shadow-xl relative overflow-hidden">
            {/* Ambient neon backdrop light glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-pink-400/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none"></div>
            
            {/* Header Form Label */}
            <div className="flex items-center gap-3 pb-4 border-b border-indigo-100 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-650 text-white flex items-center justify-center shadow-lg">
                <MessageCircle className="w-5.2 h-5.2" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 tracking-tight leading-none uppercase">Dispatch Secure Ticket</h4>
                <p className="text-[10px] text-slate-500 font-bold mt-1">Fields marked with red points must be fully declared.</p>
              </div>
            </div>

            {showSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-slate-800 rounded-2xl text-xs font-semibold space-y-1 animate-in zoom-in-95 relative z-10 shadow-sm">
                <p className="flex items-center gap-1.5 text-emerald-700 font-extrabold uppercase tracking-wide">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-650 shrink-0" />
                  Transmission cleared!
                </p>
                <p className="text-slate-600">Your query has been logged inside our central tracking dashboard under high-tier clearance. Our gamemasters will reply under 15 minutes.</p>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="space-y-4 font-semibold relative z-10 text-slate-800">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Username */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-650 tracking-wider flex items-center gap-1">
                    Your Name <span className="text-rose-500 text-sm leading-none">•</span>
                  </label>
                  <input 
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/90 focus:bg-white text-xs px-4 py-3 rounded-xl border border-indigo-100 outline-none focus:ring-2 focus:ring-indigo-400 transition-all font-bold placeholder-slate-400"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-650 tracking-wider flex items-center gap-1">
                    Email Address <span className="text-rose-500 text-sm leading-none">•</span>
                  </label>
                  <input 
                    type="email"
                    required
                    placeholder="e.g. hrrifat92@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/90 focus:bg-white text-xs px-4 py-3 rounded-xl border border-indigo-100 outline-none focus:ring-2 focus:ring-indigo-400 transition-all font-bold placeholder-slate-400"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Subject */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-650 tracking-wider block">
                    Query Subject
                  </label>
                  <input 
                    type="text"
                    placeholder="Category (e.g. Code activation delay)"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-white/90 focus:bg-white text-xs px-4 py-3 rounded-xl border border-indigo-100 outline-none focus:ring-2 focus:ring-indigo-400 transition-all font-bold placeholder-slate-400"
                  />
                </div>

                {/* Optional Phone */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-650 tracking-wider block">
                    Phone Link (Optional)
                  </label>
                  <input 
                    type="tel"
                    placeholder="+880 1314-078510"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white/90 focus:bg-white text-xs px-4 py-3 rounded-xl border border-indigo-100 outline-none focus:ring-2 focus:ring-indigo-400 transition-all font-bold placeholder-slate-400"
                  />
                </div>

              </div>

              {/* Message Box */}
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-650 tracking-wider flex items-center gap-1">
                  Communication Logs <span className="text-rose-500 text-sm leading-none">•</span>
                </label>
                <textarea 
                  required
                  rows="4"
                  placeholder="Explain your case here in detail. Always specify key codes, game titles, or transaction IDs for prompt checkouts..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white/90 focus:bg-white text-xs p-4 rounded-xl border border-indigo-100 outline-none focus:ring-2 focus:ring-indigo-400 transition-all font-bold placeholder-slate-400 resize-none font-sans"
                ></textarea>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white font-black text-xs py-3.5 rounded-xl uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-indigo-200 hover:-translate-y-0.5"
              >
                {submitting ? (
                  <span>Transmitting...</span>
                ) : (
                  <>
                    <span>Transmit Core Ticket</span>
                    <Send className="w-4.5 h-4.5 text-white shrink-0 animate-bounce" />
                  </>
                )}
              </button>

            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
