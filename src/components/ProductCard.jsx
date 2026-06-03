import React from 'react';
import { ShoppingCart, Heart, Tag, Eye } from 'lucide-react';
import { useApp } from './AppContext.jsx';

// Dynamic color pairing generator for covers since user asked to leave them empty
const getGameCoverStyle = (title = '', category = 'Action') => {
  const charSum = title.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const presets = [
    { from: 'from-blue-500', to: 'to-indigo-600', text: 'text-indigo-100', bg: 'bg-indigo-50' },
    { from: 'from-purple-500', to: 'to-rose-500', text: 'text-rose-100', bg: 'bg-rose-50' },
    { from: 'from-emerald-400', to: 'to-cyan-600', text: 'text-cyan-100', bg: 'bg-cyan-50' },
    { from: 'from-orange-400', to: 'to-amber-600', text: 'text-amber-100', bg: 'bg-amber-50' },
    { from: 'from-indigo-400', to: 'to-purple-600', text: 'text-purple-100', bg: 'bg-purple-50' },
    { from: 'from-pink-500', to: 'to-violet-600', text: 'text-violet-100', bg: 'bg-violet-50' },
  ];
  return presets[charSum % presets.length];
};

export default function ProductCard({ game }) {
  const { addToCart, toggleWishlist, wishlist, setViewParams } = useApp();

  const isWishlisted = wishlist.includes(game.id);
  const colorPreset = getGameCoverStyle(game.title, game.category);

  // Formatting helper
  const categoryLabel = "Games";
  const platformLabel = game.platform || "PC / Xbox / PS";

  return (
    <div
      id={`game-card-${game.id}`}
      className="group bg-white rounded-[24px] overflow-hidden border border-slate-100/80 hover:border-indigo-100/50 hover:shadow-2xl hover:shadow-slate-100 transition-all duration-300 flex flex-col h-auto relative w-full"
    >
      {/* CARD TOP COVER IMAGE (Beautifully styled 3:4 vertical aspect key cover to eliminate empty spaces) */}
      <div className="relative aspect-[3/4] w-full bg-slate-50 overflow-hidden select-none shrink-0 border-b border-slate-50">
        
        {game.image ? (
          <>
            <img
              src={game.image}
              alt={game.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
            {/* Action Overlay (View detail clicker) */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
              <button
                onClick={() => setViewParams('product-details', game.id)}
                className="p-3 bg-white/20 hover:bg-white/35 text-white backdrop-blur-md rounded-full transform translate-y-3 group-hover:translate-y-0 transition-all cursor-pointer"
                title="See Details"
              >
                <Eye className="w-5 h-5" />
              </button>
              <button
                onClick={() => toggleWishlist(game.id)}
                className="p-3 bg-white/20 hover:bg-white/35 text-white backdrop-blur-md rounded-full transform translate-y-3 group-hover:translate-y-0 transition-all cursor-pointer"
                title="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>
          </>
        ) : (
          /* Soft pastel linear layout simulating empty state */
          <div className={`w-full h-full bg-gradient-to-tr ${colorPreset.from} ${colorPreset.to} opacity-90 flex flex-col items-center justify-center p-6 relative`}>
            <div className="absolute inset-0 bg-black/5 mix-blend-overlay"></div>
            
            {/* Subtle Game Hub Controller SVG Grid */}
            <div className="text-white/20 absolute -right-4 -bottom-4 w-32 h-32 transform rotate-12">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 9c0-.5-.3-.9-.7-1l-3.3-.9-1.2-3.3c-.2-.6-.7-1-1.3-1s-1.1.4-1.3 1L13 7.1c-.2.5-.6.8-1 1l-3.3.4c-.6.1-1.1.6-1.1 1.2s.3 1 .8 1.2L11 12c.5.2.8.6.9 1l.4 3.3c.1.6.6 1.1 1.2 1.1s1-.4 1.2-.8L16 14.5c.2-.5.6-.8 1-.9l3.3-.4c.5-.1.7-.5.7-.9z" />
              </svg>
            </div>

            {/* Controller Wireframe Icon Center */}
            <div className="flex flex-col items-center gap-1.5 text-center relative z-10">
              <div className={`w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white ${colorPreset.text}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                  <rect x="2" y="6" width="20" height="12" rx="4" />
                  <path d="M6 12h4m-2-2v4m10-2h.01M15 12h.01" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-[10px] font-extrabold tracking-widest text-white/70 uppercase">
                {game.category} Shelf
              </span>
            </div>

            {/* Action Overlay (View detail clicker) */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
              <button
                onClick={() => setViewParams('product-details', game.id)}
                className="p-3 bg-white/20 hover:bg-white/35 text-white backdrop-blur-md rounded-full transform translate-y-3 group-hover:translate-y-0 transition-all cursor-pointer"
                title="See Details"
              >
                <Eye className="w-5 h-5" />
              </button>
              <button
                onClick={() => toggleWishlist(game.id)}
                className="p-3 bg-white/20 hover:bg-white/35 text-white backdrop-blur-md rounded-full transform translate-y-3 group-hover:translate-y-0 transition-all cursor-pointer"
                title="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>
          </div>
        )}

        {/* Small discount counter badge */}
        {game.originalPrice > game.price && (
          <div className="absolute top-4 left-4 bg-rose-500 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-full shadow-md tracking-wider uppercase z-10">
            -{Math.round(((game.originalPrice - game.price) / game.originalPrice) * 100)}%
          </div>
        )}
      </div>

      {/* CARD METADATA CONTENT AREA (Exactly aligned to image metadata stack) */}
      <div className="p-3.5 pb-3 flex flex-col justify-between flex-1">
        <div>
          {/* Games • Platform tag line */}
          <div className="text-[10px] font-bold text-slate-400 tracking-wide mb-1 flex items-center gap-1.5 uppercase">
            <span>{categoryLabel}</span>
            <span className="text-slate-300">•</span>
            <span>{platformLabel}</span>
          </div>

          {/* Game bold title */}
          <h3
            onClick={() => setViewParams('product-details', game.id)}
            className="text-sm font-extrabold text-slate-800 hover:text-indigo-600 cursor-pointer h-10 line-clamp-2 transition-colors tracking-tight leading-tight mb-1 pr-2"
          >
            {game.title}
          </h3>
        </div>

        {/* Price and Add Context actions */}
        <div className="flex items-end justify-between mt-auto">
          {/* Exact color-preset matching orange price */}
          <div className="flex flex-col">
            {game.originalPrice > game.price && (
              <span className="text-xs line-through text-slate-400 font-bold block">
                ${game.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-base font-black text-rose-500 tracking-tight leading-none">
              ${game.price.toFixed(2)}
            </span>
          </div>

          {/* Quick inline cart adding button */}
          <button
            onClick={() => addToCart(game)}
            className="p-2.5 bg-slate-50 hover:bg-rose-500 hover:text-white border border-slate-100 hover:border-rose-500 text-slate-400 rounded-full cursor-pointer transition-all active:scale-90"
            title="Add instant to Cart"
          >
            <ShoppingCart className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* HOVER EXPANSION CORAL ADD TO CART CTA BAR (Signature detail of the hovered card in the image!) */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-white scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-300 space-y-3 border-t border-slate-50-inner z-20">
        <button
          onClick={() => addToCart(game)}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-orange-100 active:scale-95 transition-all text-center tracking-normal leading-none"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
