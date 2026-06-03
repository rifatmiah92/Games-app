import React, { useState, useEffect } from 'react';
import { ChevronRight, ArrowRight, Sliders, Gamepad2, ArrowUpDown, ChevronDown, Flame, Moon, Sparkles } from 'lucide-react';
import { useApp } from '../components/AppContext.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function Home() {
  const { games, setViewParams, addToCart } = useApp();
  
  const [activeTab, setActiveTab] = useState('bestsellers'); // 'bestsellers' | 'newest'
  const [maxPriceFilter, setMaxPriceFilter] = useState(150);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto Hero Slider timer
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(slideTimer);
  }, []);

  // Filter games based on current selectors
  const filteredGames = games
    .filter(game => {
      // Filter by Price range slider
      if (game.price > maxPriceFilter) return false;
      return true;
    })
    .sort((a, b) => {
      if (activeTab === 'newest') {
        return new Date(b.releaseDate) - new Date(a.releaseDate);
      }
      // Bestsellers sorted by ranking
      return b.rating - a.rating;
    });

  // Hero slide contents
  const slides = [
    {
      subtitle: "Over 2,000 games",
      title: "Best Deals on Jamkey",
      gradient: "from-blue-700 via-indigo-600 to-indigo-850",
      image: "/images/slide1.jpg",
      cta: "View Offers"
    },
    {
      subtitle: "Daily Flash Activations",
      title: "Exclusive Season Keys",
      gradient: "from-emerald-700 via-teal-650 to-cyan-850",
      image: "/images/slide2.jpg",
      cta: "Browse Deals"
    },
    {
      subtitle: "Instant Digital Delivery",
      title: "Unlock Global Esports",
      gradient: "from-pink-700 via-purple-700 to-violet-900",
      image: "/images/slide3.jpg",
      cta: "Explore Now"
    }
  ];

  const currentSlideGrad = slides[currentSlide].gradient;

  return (
    <div id="home-page" className="space-y-16 animate-in fade-in-50 duration-300">
      
      {/* 1. HERO SLIDE + SIDEBAR CATEGORIES BLOCK (Exactly matches the reference image layout structure!) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Side: Interactive Hero Banner Slider without dark overlay shadows (2/3 width) */}
        <div className={`lg:col-span-2 relative min-h-[365px] rounded-[32px] overflow-hidden flex flex-col justify-between p-8 sm:p-12 text-white transition-all duration-700 bg-gradient-to-br ${currentSlideGrad}`}>
          
          {/* Active Background Image with clean state transitions, full opacity & zero shadows */}
          {slides.map((slide, sIdx) => (
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.title}
              referrerPolicy="no-referrer"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
              className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-1000 select-none pointer-events-none ${
                currentSlide === sIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
            />
          ))}

          {/* Subtle Grid Backdrop Layer */}
          <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none z-5"></div>
          
          {/* Animated Slide Transitions */}
          <div className="relative z-10 my-auto space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-100 block animate-pulse">
              {slides[currentSlide].subtitle}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight max-w-sm">
              {slides[currentSlide].title}
            </h1>
            
            <button
              onClick={() => setViewParams('explore')}
              className="mt-4 flex items-center gap-2 bg-white/15 hover:bg-white text-white hover:text-indigo-950 px-6 py-3.5 rounded-full border border-white/25 hover:border-transparent font-bold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-lg hover:shadow-white/20 active:scale-95 group"
            >
              {slides[currentSlide].cta}
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          {/* Controller Blueprint Vector Drawing (Exact replica style of reference image right side!) */}
          <div className="absolute right-0 bottom-0 top-0 w-1/2 hidden md:flex items-center justify-center opacity-25 z-5 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-5/6 h-5/6 stroke-indigo-200 stroke-[0.3]" fill="none">
              {/* Drafting grid lines */}
              <line x1="0" y1="50" x2="100" y2="50" strokeDasharray="1,2" />
              <line x1="50" y1="0" x2="50" y2="100" strokeDasharray="1,2" />
              <circle cx="50" cy="50" r="40" strokeDasharray="2,2" />
              {/* Controller shapes */}
              <rect x="25" y="32" width="50" height="36" rx="18" strokeWidth="0.8" />
              <circle cx="38" cy="50" r="6" />
              <circle cx="62" cy="50" r="6" />
              {/* D-Pad draft */}
              <path d="M38 41 v18 M34 50 h8" strokeWidth="1.2" strokeLinecap="round" />
              {/* Action buttons draft */}
              <circle cx="59" cy="46" r="1.5" fill="currentColor" />
              <circle cx="65" cy="46" r="1.5" fill="currentColor" />
              <circle cx="62" cy="54" r="1.5" fill="currentColor" />
            </svg>
          </div>

          {/* Dots Indicator Controller matching image bottom center */}
          <div className="flex items-center gap-2 relative z-10 self-center sm:self-start">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                  currentSlide === i ? 'w-6 bg-white' : 'w-2 bg-white/40'
                }`}
                title={`Jump to slide ${i + 1}`}
              ></button>
            ))}
          </div>

        </div>

        {/* Right Side: Jamkey Signature Category Sidebar Cards (1/3 width) */}
        <div className="flex flex-col justify-between gap-4">
          
          {/* Grid of categories with specific presets */}
          {[
            { tag: "Arcade", count: "156 games", bg: "bg-gradient-to-r from-orange-400 to-orange-500", color: "orange" },
            { tag: "Strategy", count: "312 games", bg: "bg-gradient-to-r from-pink-500 to-rose-500", color: "rose" },
            { tag: "Action", count: "290 games", bg: "bg-gradient-to-r from-emerald-400 to-teal-500", color: "teal" }
          ].map((cat) => (
            <div
              key={cat.tag}
              onClick={() => { setViewParams('explore'); }}
              className="group relative rounded-3xl overflow-hidden p-6 text-white cursor-pointer hover:shadow-xl hover:shadow-slate-100 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-between h-[105px] border border-transparent hover:border-slate-100"
            >
              {/* Gradient layer */}
              <div className={`absolute inset-0 ${cat.bg} transition-all duration-300 bg-size-200 group-hover:brightness-105`}></div>
              
              <div className="relative z-10 space-y-0.5">
                <h3 className="text-base font-black tracking-tight">{cat.tag}</h3>
                <span className="text-[10px] font-extrabold tracking-wider uppercase text-white/80">{cat.count}</span>
              </div>

              {/* Mini Arrow Trigger */}
              <div className="relative z-10 w-9 h-9 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center transform group-hover:translate-x-1 transition-transform border border-white/20">
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          ))}

          {/* purple categories dropdown Show All block */}
          <div
            onClick={() => setViewParams('explore')}
            className="group relative rounded-3xl overflow-hidden p-6 text-white bg-gradient-to-r from-violet-600 to-indigo-700 cursor-pointer hover:shadow-xl hover:shadow-slate-100 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-between h-[105px]"
          >
            <div className="relative z-10 space-y-0.5">
              <h3 className="text-base font-black tracking-tight">Show All</h3>
              <span className="text-[10px] font-extrabold tracking-wider uppercase text-white/80">+25 Categories</span>
            </div>
            
            <div className="relative z-10 w-9 h-9 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center transform group-hover:translate-y-0.5 transition-transform border border-white/20">
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </div>
          </div>

        </div>

      </section>

      {/* 2. MAIN PRODUCTS GRID SECTION WITH LIVE PRICE SLIDER & TABS */}
      <section className="space-y-8">
        
        {/* Title & Filter bar combined */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-4 border-b border-neutral-100">
          
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Our Products</h2>
            <p className="text-xs text-slate-400">Handpicked gaming digital activations in real-time</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            
            {/* Filter Tabs (Bestsellers / Newest) */}
            <div className="bg-slate-100 p-1 rounded-full flex items-center gap-1 self-start">
              <button
                onClick={() => setActiveTab('bestsellers')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'bestsellers'
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-100'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Bestsellers
              </button>
              <button
                onClick={() => setActiveTab('newest')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'newest'
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Newest
              </button>
            </div>

            {/* Price Range Filter Slider (Fully Functional client-side list pruner) */}
            <div className="flex items-center gap-4 border border-slate-100 bg-slate-50/50 px-5 py-3 rounded-2xl min-w-[280px]">
              <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider shrink-0">
                Price Range <strong className="text-orange-500 font-black font-mono ml-1">$15 - ${maxPriceFilter}</strong>
              </span>
              <input
                type="range"
                min="15"
                max="150"
                value={maxPriceFilter}
                onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500 outline-hidden"
              />
            </div>

          </div>

        </div>

        {/* Dynamic Empty State if Filter yields zero items */}
        {filteredGames.length === 0 ? (
          <div className="p-12 text-center bg-slate-50 rounded-[32px] space-y-4">
            <Gamepad2 className="w-12 h-12 text-slate-300 mx-auto animate-bounce" />
            <h3 className="text-base font-extrabold text-slate-700">No Activations in this Budget</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">None of our premium seeded games are valued under ${maxPriceFilter} currently. Drag the slider right to expand options!</p>
            <button
              onClick={() => setMaxPriceFilter(150)}
              className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer"
            >
              Reset Slider Filter
            </button>
          </div>
        ) : (
          /* Game Cards Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredGames.slice(0, 8).map((game) => (
              <ProductCard key={game.id} game={game} />
            ))}
          </div>
        )}

        {/* 3. SHOW MORE CTA BUTTON matching reference (Styled with ultra colorful gradients on hover) */}
        <div className="flex justify-center pt-8">
          <button
            onClick={() => setViewParams('explore')}
            className="group flex items-center gap-2 px-8 py-4 border border-slate-200 hover:border-transparent text-slate-700 hover:text-white bg-white hover:bg-gradient-to-r hover:from-indigo-600 hover:via-purple-600 hover:to-pink-500 font-extrabold text-xs tracking-wider uppercase rounded-full transition-all duration-300 active:scale-95 cursor-pointer shadow-md shadow-slate-100 hover:shadow-lg hover:shadow-indigo-200/50"
          >
            Show More
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-white transform group-hover:translate-y-0.5 transition-all duration-300" />
          </button>
        </div>

      </section>

      {/* 4. STATIC TRIPLE QUALITY BADGE VALUE PROP BLOCK */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-neutral-100">
        {[
          { icon: "⚡", title: "10-Sec Instant Key Delivery", desc: "No physical storage wait times. Your licensed original key lands directly inside your inbox and dashboard wallet instantly." },
          { icon: "🛡️", title: "100% Authorized Keys Only", desc: "Acquired entirely from directly official publisher relationships. Verified activations guaranteed across Playstation, Origin, Steam." },
          { icon: "🏷️", title: "Unrivalled Global Pricing", desc: "Dynamic wholesale connections secure top tier discounts, translating directly into affordable activations for your rig." }
        ].map((prop, idx) => (
          <div key={idx} className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100/50 p-6 rounded-[24px] space-y-3 transition-colors">
            <span className="text-3xl block">{prop.icon}</span>
            <h3 className="text-sm font-extrabold text-slate-800 tracking-tight">{prop.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">{prop.desc}</p>
          </div>
        ))}
      </section>

    </div>
  );
}
