import React from 'react';
import { useApp, AppProvider } from './components/AppContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import AIHelper from './components/AIHelper.jsx';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X } from 'lucide-react';

// Core Pages imports
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Blog from './pages/Blog.jsx';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';

function AppShell() {
  const { currentView, toasts, removeToast } = useApp();

  // Route router handler
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home />;
      case 'explore':
        return <Explore />;
      case 'product-details':
        return <ProductDetails />;
      case 'cart':
        return <Cart />;
      case 'checkout':
        return <Checkout />;
      case 'auth':
        return <Auth />;
      case 'dashboard':
        return <Dashboard />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      case 'about':
        return <About />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-100 via-purple-100 to-pink-100 flex flex-col font-sans select-none overflow-x-hidden antialiased relative">
      {/* Decorative ambient glowing gradient overlays (adds highly crafted, beautiful colors globally to the website) */}
      <div className="absolute top-0 left-[-10%] w-[55vw] h-[55vw] bg-indigo-500/20 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[50vw] h-[50vw] bg-pink-500/20 rounded-full blur-[140px] pointer-events-none z-0"></div>
      <div className="absolute top-[35%] right-[5%] w-[40vw] h-[40vw] bg-cyan-400/15 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* 1. STICKY NAVBAR HEADER */}
      <Navbar />

      {/* 2. MAIN APPLICATION WORKSPACE VIEWPORT (with aesthetic layer offsets) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-grow relative z-10">
        <div className="bg-gradient-to-br from-indigo-50/90 via-purple-50/85 to-pink-50/90 backdrop-blur-2xl rounded-[36px] border border-indigo-200/50 p-6 sm:p-10 shadow-2xl shadow-indigo-200/40 min-h-[550px]">
          {renderView()}
        </div>
      </main>

      {/* 3. CORE VALUE CHANNELS & FOOTER */}
      <Footer />

      {/* 4. FLOATING AI RECOMMENDATION ASSISTANT */}
      <AIHelper />

      {/* 5. GORGEOUS FLOATING REAL-TIME PORTAL TOASTERS */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        <AnimatePresence>
          {toasts && toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 35, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.2 } }}
              className="pointer-events-auto bg-slate-900/95 backdrop-blur-md text-white p-4 rounded-2xl shadow-2xl border border-indigo-500/30 flex items-start gap-3.5"
            >
              <div className="p-2 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-xl text-white shadow-lg shadow-indigo-500/20 shrink-0">
                <ShoppingBag className="w-4.5 h-4.5 animate-bounce" />
              </div>
              
              <div className="flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-300">System Dispatch</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>
                <p className="text-xs font-bold leading-relaxed text-slate-100">{toast.message}</p>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-white p-1 hover:bg-white/10 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
