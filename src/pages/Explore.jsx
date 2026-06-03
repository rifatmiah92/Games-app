import React, { useState, useEffect } from 'react';
import { Search, Filter, Sliders, Gamepad, Layers, Star, X, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../components/AppContext.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function Explore() {
  const { games, globalSearch, setGlobalSearch } = useApp();

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [maxPrice, setMaxPrice] = useState(150);
  const [minRating, setMinRating] = useState(0);
  const [sortOption, setSortOption] = useState('newest'); // 'price-low' | 'price-high' | 'rating' | 'newest'
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Extract real dynamic categories & platforms to render filters!
  const categories = ['all', ...new Set(games.map(g => g.category))];
  const platforms = ['all', ...new Set(games.map(g => g.platform))];

  // Apply filters
  const processedGames = games
    .filter(g => {
      // 1. Navbar / Local text Search
      if (globalSearch && !g.title.toLowerCase().includes(globalSearch.toLowerCase()) && !g.category.toLowerCase().includes(globalSearch.toLowerCase())) {
        return false;
      }
      // 2. Select Category
      if (selectedCategory !== 'all' && g.category !== selectedCategory) {
        return false;
      }
      // 3. Select Platform
      if (selectedPlatform !== 'all' && g.platform !== selectedPlatform) {
        return false;
      }
      // 4. Max Price
      if (g.price > maxPrice) {
        return false;
      }
      // 5. Min Rating
      if (g.rating < minRating) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortOption === 'price-low') return a.price - b.price;
      if (sortOption === 'price-high') return b.price - a.price;
      if (sortOption === 'rating') return b.rating - a.rating;
      return new Date(b.releaseDate) - new Date(a.releaseDate); // default newest
    });

  // Pagination bounds
  const totalItems = processedGames.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedGames = processedGames.slice(startIndex, startIndex + itemsPerPage);

  // Jump to first page if filters narrow results down
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedPlatform, maxPrice, minRating, sortOption, globalSearch]);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedPlatform('all');
    setMaxPrice(150);
    setMinRating(0);
    setSortOption('newest');
    setGlobalSearch('');
  };

  return (
    <div id="explore-page" className="space-y-8 animate-in fade-in-50 duration-300">
      
      {/* Page Title & Status */}
      <div className="space-y-1">
        <h1 className="text-3xl font-black text-slate-800 tracking-tight">Explore Activations</h1>
        <p className="text-xs text-slate-400">Filter, search, and secure legitimate keys for multiple platforms</p>
      </div>

      {/* Grid: Left Filters Sidebar, Right Products Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* NEW DESIGN: SIMPLE, EXTREMELY COLORFUL & SHARP QUICK FILTERS */}
        <aside className="space-y-6 bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 p-6 border-2 border-indigo-400/40 rounded-[32px] shadow-2xl h-fit relative overflow-hidden text-white">
          
          {/* Neon gradient highlights */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 via-cyan-400 to-yellow-400"></div>
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>

          {/* Sidebar Header Block */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Sliders className="w-4.5 h-4.5 text-pink-500 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-cyan-300">Quick Filters</span>
            </div>
            <button
              onClick={clearFilters}
              className="text-[9px] font-black uppercase tracking-wider text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 px-2.5 py-1.5 rounded-lg shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              Reset
            </button>
          </div>

          {/* Simple Widget 1: Genres Select (Dynamic custom colorful active buttons) */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-black tracking-widest text-slate-300 block flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-pink-400" /> Choose Genre
            </span>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat, idx) => {
                const isActive = selectedCategory === cat;
                const badges = [
                  'bg-gradient-to-r from-pink-500 to-rose-500 shadow-pink-500/20',
                  'bg-gradient-to-r from-indigo-500 to-blue-600 shadow-indigo-500/20',
                  'bg-gradient-to-r from-purple-500 to-violet-600 shadow-purple-500/20',
                  'bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-500/20',
                  'bg-gradient-to-r from-amber-500 to-orange-500 shadow-amber-500/20'
                ];
                const gradientStyle = badges[idx % badges.length];

                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-[10px] font-black uppercase tracking-wider px-3.5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer active:scale-95 ${
                      isActive
                        ? `${gradientStyle} text-white shadow-lg scale-102 border-transparent`
                        : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5 hover:border-white/15'
                    }`}
                  >
                    {cat === 'all' ? 'All Genres' : cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Simple Widget 2: Device Hub (Horizontal quick pill selectors with icon badges) */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-black tracking-widest text-slate-300 block flex items-center gap-1.5">
              <Gamepad className="w-3.5 h-3.5 text-cyan-400" /> Devices
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {platforms.map((pl) => {
                const isActive = selectedPlatform === pl;
                return (
                  <button
                    key={pl}
                    onClick={() => setSelectedPlatform(pl)}
                    className={`text-[10px] font-black uppercase tracking-wider p-2.5 rounded-xl text-center transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-transparent shadow-lg shadow-cyan-500/20 scale-[1.02]'
                        : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/5 hover:border-white/15'
                    }`}
                  >
                    {pl === 'all' ? 'All Support' : pl}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Simple Widget 3: Live Custom budget Tracker */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-widest">
              <span className="text-slate-300">Budget Limit</span>
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 text-slate-950 font-black font-mono text-[10px] px-2.5 py-0.5 rounded-full shadow-md">
                ${maxPrice}
              </span>
            </div>
            
            <input
              type="range"
              min="10"
              max="150"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            
            <div className="flex justify-between text-[8px] font-black text-slate-400 font-mono tracking-wider">
              <span>MIN $10</span>
              <span>MAX $150</span>
            </div>
          </div>

        </aside>

        {/* PRODUCTS STREAM AREA (3 columns on desktop) */}
        <section className="lg:col-span-3 space-y-6">
          
          {/* Top toolbar options (sorting & match counter) */}
          <div className="flex items-center justify-between bg-slate-50 px-5 py-4 rounded-2xl border border-slate-100 text-xs">
            <span className="font-extrabold text-slate-500 uppercase tracking-wider">
              Matches Found: <strong className="text-indigo-600 font-extrabold ml-1">{totalItems} Games</strong>
            </span>
            
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-semibold flex items-center gap-1 shrink-0">
                <ArrowUpDown className="w-3.5 h-3.5" /> Sort By
              </span>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="bg-transparent text-slate-700 font-bold border-none outline-hidden cursor-pointer"
              >
                <option value="newest">Publish Date</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Review Ratings</option>
              </select>
            </div>
          </div>

          {/* Cards collection */}
          {paginatedGames.length === 0 ? (
            <div className="py-24 text-center bg-white border border-slate-100 rounded-[32px] space-y-4">
              <Gamepad className="w-16 h-16 text-slate-200 mx-auto animate-pulse" />
              <h3 className="text-lg font-black text-slate-700">No Activations Found</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">None of our seeded options matched your exact category, price point or platform search query.</p>
              <button
                onClick={clearFilters}
                className="bg-indigo-600 text-white font-bold text-xs px-6 py-3 rounded-full hover:bg-indigo-700 active:scale-95 transition-transform"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedGames.map((game) => (
                <ProductCard key={game.id} game={game} />
              ))}
            </div>
          )}

          {/* Pagination Blocks */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-6">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:bg-slate-100/50 disabled:border-transparent text-slate-500 disabled:text-slate-300 cursor-pointer transition-colors"
                title="Previous Page"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 rounded-xl font-extrabold text-xs transition-all cursor-pointer ${
                      currentPage === i + 1
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-105'
                        : 'bg-white border border-slate-200 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:bg-slate-100/50 disabled:border-transparent text-slate-500 disabled:text-slate-300 cursor-pointer transition-colors"
                title="Next Page"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}

        </section>

      </div>

    </div>
  );
}
