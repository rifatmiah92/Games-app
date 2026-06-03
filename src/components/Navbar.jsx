import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, LogOut, User, LayoutDashboard, Compass, BookOpen, Mail, HelpCircle } from 'lucide-react';
import { useApp } from './AppContext.jsx';

export default function Navbar() {
  const {
    currentUser,
    cart,
    wishlist,
    globalSearch,
    setGlobalSearch,
    setViewParams,
    logoutUser
  } = useApp();

  const [showDropdown, setShowDropdown] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setViewParams('explore');
  };

  const handleLogoClick = () => {
    setGlobalSearch('');
    setViewParams('home');
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border-b border-indigo-500/30 shadow-lg text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* LOGO (Match uploaded Jamkey aesthetic with colorful spectrum) */}
        <div id="nav-logo" className="flex items-center cursor-pointer shrink-0" onClick={handleLogoClick}>
          <span className="text-2xl font-black text-white tracking-tight select-none transform hover:scale-105 transition-transform duration-300">
            JAM<span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400">KEY</span>
          </span>
        </div>

        {/* SEARCH BAR (Exact match to reference UI: fully rounded pill, soft light background) */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-lg mx-4">
          <div className="relative w-full">
            <input
              id="search-input"
              type="text"
              placeholder="Search games..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              className="w-full bg-white/10 hover:bg-white/15 focus:bg-white/20 text-white placeholder-white/40 text-sm pl-12 pr-4 py-3 rounded-full border border-white/10 focus:border-pink-550 focus:ring-1 focus:ring-pink-500 transition-all outline-hidden"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-300" />
          </div>
        </form>

        {/* NAVIGATION LINKS / PORTALS */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-indigo-100">
          <button onClick={() => setViewParams('explore')} className="hover:text-pink-400 transition-colors flex items-center gap-1.5 cursor-pointer">
            <Compass className="w-4 h-4 text-pink-400 animate-pulse" /> Explore
          </button>
          <button onClick={() => setViewParams('blog')} className="hover:text-pink-400 transition-colors flex items-center gap-1.5 cursor-pointer">
            <BookOpen className="w-4 h-4 text-purple-400" /> News
          </button>
          <button onClick={() => setViewParams('about')} className="hover:text-pink-400 transition-colors flex items-center gap-1.5 cursor-pointer">
            <HelpCircle className="w-4 h-4 text-amber-400" /> About Us
          </button>
          <button onClick={() => setViewParams('contact')} className="hover:text-pink-400 transition-colors flex items-center gap-1.5 cursor-pointer">
            <Mail className="w-4 h-4 text-cyan-400" /> Contact
          </button>
        </nav>

        {/* USER UTILITIES (Login status, cart, wishlist) */}
        <div className="flex items-center gap-4">
          
          {/* Wishlist Button */}
          <button
            id="wishlist-btn"
            onClick={() => setViewParams(currentUser ? 'dashboard' : 'auth')}
            className="p-2.5 rounded-full text-indigo-100 hover:bg-white/10 hover:text-white relative border border-transparent transition-all cursor-pointer"
            title="Wishlist"
          >
            <Heart className={`w-[22px] h-[22px] ${wishlist.length > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
            )}
          </button>

          {/* Cart Icon with badge counter */}
          <button
            id="cart-btn"
            onClick={() => setViewParams('cart')}
            className="p-2.5 rounded-full text-indigo-100 hover:bg-white/10 hover:text-white relative border border-transparent transition-all cursor-pointer"
            title="Cart"
          >
            <ShoppingBag className="w-[22px] h-[22px]" />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                {totalCartItems}
              </span>
            )}
          </button>

          {/* User Auth Buttons / Dropdown */}
          {currentUser ? (
            <div className="relative shrink-0">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 pl-3 pr-4 py-2 bg-white/10 hover:bg-white/20 rounded-full border border-white/10 transition-all cursor-pointer text-white font-medium text-sm"
              >
                <div className="w-7 h-7 rounded-full bg-pink-550 bg-gradient-to-tr from-pink-500 to-rose-500 text-white flex items-center justify-center text-xs font-bold">
                  {currentUser.email[0].toUpperCase()}
                </div>
                <span className="max-w-[70px] truncate hidden sm:inline">{currentUser.name || currentUser.email.split('@')[0]}</span>
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2.5 w-56 bg-slate-900 rounded-2xl shadow-xl border border-indigo-500/20 py-2 text-white animate-in fade-in-50 slide-in-from-top-3 duration-200">
                  <div className="px-4 py-2 border-b border-white/10">
                    <p className="text-xs text-indigo-300">Signed in as</p>
                    <p className="text-sm font-semibold text-white truncate">{currentUser.email}</p>
                    <span className="inline-block mt-1 text-[10px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 bg-indigo-500/25 text-pink-300 rounded">
                      {currentUser.role} Account
                    </span>
                  </div>

                  <button
                    onClick={() => { setViewParams('dashboard'); setShowDropdown(false); }}
                    className="w-full text-left px-4 py-2.5 hover:bg-white/10 text-indigo-100 text-sm flex items-center gap-2.5 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-indigo-300" />
                    My Dashboard
                  </button>

                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => { setViewParams('dashboard'); setShowDropdown(false); }}
                      className="w-full text-left px-4 py-2.5 hover:bg-indigo-500/10 text-pink-400 text-sm font-medium flex items-center gap-2.5 cursor-pointer"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Admin Dashboard
                    </button>
                  )}

                  <button
                    onClick={() => { logoutUser(); setShowDropdown(false); }}
                    className="w-full text-left px-4 py-2.5 hover:bg-rose-950/40 text-rose-400 text-sm flex items-center gap-2.5 border-t border-white/10 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                id="login-btn"
                onClick={() => setViewParams('auth')}
                className="text-indigo-100 hover:text-pink-400 font-bold text-sm px-4 py-2.5 cursor-pointer transition-colors"
              >
                Login
              </button>
              <button
                id="signup-btn"
                onClick={() => setViewParams('auth')}
                className="bg-transparent hover:bg-white/10 text-white hover:text-pink-300 font-bold text-sm px-5 py-2.5 rounded-full border border-white/20 hover:border-pink-500 transition-all cursor-pointer box-border"
              >
                Sign up
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
