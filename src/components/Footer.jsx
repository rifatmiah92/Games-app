import React from 'react';
import { useApp } from './AppContext.jsx';

export default function Footer() {
  const { setViewParams } = useApp();

  return (
    <footer className="bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 text-indigo-200 border-t border-indigo-500/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid containing logo, multi-columns, and socials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">
          
          {/* Logo & Brand statement */}
          <div className="space-y-4">
            <div className="flex items-center cursor-pointer" onClick={() => setViewParams('home')}>
              <span className="text-xl font-black text-white tracking-tight transform hover:scale-105 transition-transform duration-300">
                JAM<span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400">KEY</span>
              </span>
            </div>
            <p className="text-xs text-indigo-200/60 max-w-sm leading-relaxed">
              Jamkey is your premium, high-speed gaming key distributor and platform. Deploying fully licensed digital activations across PlayStation, Steam, Xbox, and Nintendo ecosystems seamlessly since 2019.
            </p>
          </div>

          {/* Jamkey Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 uppercase tracking-widest">Jamkey</h4>
            <ul className="space-y-2.5 text-xs font-semibold text-indigo-200/70">
              <li>
                <button onClick={() => setViewParams('about')} className="hover:text-pink-400 transition-colors">About Us</button>
              </li>
              <li>
                <button onClick={() => setViewParams('contact')} className="hover:text-pink-400 transition-colors">Support Hub</button>
              </li>
              <li>
                <button onClick={() => setViewParams('contact')} className="hover:text-pink-400 transition-colors">Contact</button>
              </li>
              <li>
                <button onClick={() => setViewParams('about')} className="hover:text-pink-400 transition-colors">FAQ</button>
              </li>
            </ul>
          </div>

          {/* Our Products Categories */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 uppercase tracking-widest">Our Products</h4>
            <ul className="space-y-2.5 text-xs font-semibold text-indigo-200/70">
              <li>
                <button onClick={() => setViewParams('explore')} className="hover:text-pink-400 transition-colors">Games</button>
              </li>
              <li>
                <span className="text-indigo-200/40 cursor-not-allowed">Cards and Points</span>
              </li>
              <li>
                <span className="text-indigo-200/40 cursor-not-allowed">Subscriptions</span>
              </li>
              <li>
                <span className="text-indigo-200/40 cursor-not-allowed">DLC & Expansions</span>
              </li>
              <li>
                <span className="text-indigo-200/40 cursor-not-allowed">Software Solutions</span>
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div className="space-y-4">
            <h4 className="text-sm font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 uppercase tracking-widest">Follow Us</h4>
            <div className="flex items-center gap-3">
              {['facebook', 'google-plus', 'linkedin', 'twitter'].map((soc) => (
                <a
                  key={soc}
                  href="#"
                  className="w-10 h-10 bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center rounded-full hover:shadow-lg hover:shadow-pink-500/20 hover:scale-105 active:scale-95 transition-all text-white hover:text-pink-400 hover:border-pink-550"
                  onClick={(e) => e.preventDefault()}
                >
                  <span className="capitalize text-xs font-bold font-mono">
                    {soc === 'facebook' ? 'f' : soc === 'google-plus' ? 'G+' : soc === 'linkedin' ? 'in' : 't'}
                  </span>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-indigo-200/50">
          <div>
            © 2026 Jamkey. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>Terms of Use</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
