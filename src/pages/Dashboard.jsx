import React, { useState, useEffect } from 'react';
import {
  User, ShoppingBag, Heart, MessageSquare, Settings as SettingsIcon,
  LayoutDashboard, Plus, Users, Receipt, TrendingUp, DollarSign,
  Briefcase, Trash2, Edit, Save, CheckCircle, Gamepad2, ArrowRight,
  BookOpen
} from 'lucide-react';
import { useApp } from '../components/AppContext.jsx';

export default function Dashboard() {
  const {
    currentUser,
    wishlist,
    games,
    addToCart,
    toggleWishlist,
    setViewParams,
    logoutUser,
    setCurrentUser,
    addToast
  } = useApp();

  // Redirect to Auth if not logged in
  if (!currentUser) {
    useEffect(() => {
      setViewParams('auth');
    }, []);
    return null;
  }

  // Dashboard configuration
  const isAdmin = currentUser.role === 'admin' || currentUser.email === 'hrrifat92@gmail.com';
  const [activeMenu, setActiveMenu] = useState(isAdmin ? 'admin-analytics' : 'profile');

  // Profile edit states
  const [profileName, setProfileName] = useState(currentUser?.name || currentUser?.email.split('@')[0] || '');
  const [profileEmail, setProfileEmail] = useState(currentUser?.email || '');
  const [profileRole, setProfileRole] = useState(currentUser?.role || 'user');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');

  // Keep profile form synced back with changes
  useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name || currentUser.email.split('@')[0]);
      setProfileEmail(currentUser.email);
      setProfileRole(currentUser.role || 'user');
    }
  }, [currentUser]);

  // Shared state statistics loaded from DB
  const [adminStats, setAdminStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);

  // Form states for creating / editing games (Admin)
  const [isEditingGame, setIsEditingGame] = useState(null); // id of game
  const [gameTitle, setGameTitle] = useState('');
  const [gamePrice, setGamePrice] = useState('');
  const [gamePlatform, setGamePlatform] = useState('Xbox One');
  const [gameCategory, setGameCategory] = useState('Action');
  const [gameDesc, setGameDesc] = useState('');
  const [gameImage, setGameImage] = useState(''); // Base64 or URL

  // Fetch blogs state and CRUD states
  const [blogs, setBlogs] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(false);
  const [isEditingBlog, setIsEditingBlog] = useState(null);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogSummary, setBlogSummary] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogAuthor, setBlogAuthor] = useState('');
  const [blogReadTime, setBlogReadTime] = useState('5 min read');
  const [blogCategory, setBlogCategory] = useState('Industry News');
  const [blogImage, setBlogImage] = useState('');

  // Fetch blogs list from backend
  const fetchBlogs = () => {
    setLoadingBlogs(true);
    fetch('/api/blogs')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setBlogs(data.blogs);
        }
      })
      .catch(err => console.error("Error loaded blogs:", err))
      .finally(() => setLoadingBlogs(false));
  };

  // Fetch admin dashboard figures from express backend
  const fetchDashboardStats = () => {
    if (!isAdmin) return;
    setLoadingStats(true);
    fetch('/api/admin/dashboard')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setAdminStats(data);
        }
      })
      .catch(err => console.error("Error loaded analytics dashboard:", err))
      .finally(() => setLoadingStats(false));
  };

  useEffect(() => {
    fetchDashboardStats();
    fetchBlogs();
  }, [activeMenu]);

  // Manage games actions
  const handleAddOrEditGame = async (e) => {
    e.preventDefault();
    if (!gameTitle || !gamePrice) return;

    const payload = {
      title: gameTitle,
      price: parseFloat(gamePrice),
      platform: gamePlatform,
      category: gameCategory,
      description: gameDesc,
      image: gameImage
    };

    try {
      let url = '/api/games';
      let method = 'POST';

      if (isEditingGame) {
        url = `/api/games/${isEditingGame}`;
        method = 'PUT';
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setIsEditingGame(null);
        setGameTitle('');
        setGamePrice('');
        setGameDesc('');
        setGameImage('');
        fetchDashboardStats();
        addToast(isEditingGame ? 'Product activation profile updated!' : 'Product activation registered!', 'success');
      }
    } catch (err) {
      console.error("Failed adding game:", err);
    }
  };

  const startEditGame = (gameItem) => {
    setIsEditingGame(gameItem.id);
    setGameTitle(gameItem.title);
    setGamePrice(gameItem.price);
    setGamePlatform(gameItem.platform);
    setGameCategory(gameItem.category || 'Action');
    setGameDesc(gameItem.description || '');
    setGameImage(gameItem.image || '');
  };

  const handleDeleteGame = async (gameId) => {
    if (!confirm("Are you sure you want to remove this game?")) return;
    try {
      const res = await fetch(`/api/games/${gameId}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchDashboardStats();
        addToast('Product activation removed.', 'success');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Manage News / Blog actions
  const handleAddOrEditBlog = async (e) => {
    e.preventDefault();
    if (!blogTitle || !blogSummary || !blogContent || !blogAuthor) {
      addToast('Please fill all required inputs!', 'error');
      return;
    }

    const payload = {
      title: blogTitle,
      summary: blogSummary,
      content: blogContent,
      author: blogAuthor,
      readTime: blogReadTime,
      category: blogCategory,
      image: blogImage
    };

    try {
      let url = '/api/blogs';
      let method = 'POST';

      if (isEditingBlog) {
        url = `/api/blogs/${isEditingBlog}`;
        method = 'PUT';
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        addToast(isEditingBlog ? 'News article updated successfully!' : 'News article created successfully!', 'success');
        setIsEditingBlog(null);
        setBlogTitle('');
        setBlogSummary('');
        setBlogContent('');
        setBlogAuthor('');
        setBlogReadTime('5 min read');
        setBlogCategory('Industry News');
        setBlogImage('');
        fetchBlogs();
      } else {
        alert(data.error || 'Failed saving article.');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving news post.');
    }
  };

  const startEditBlog = (b) => {
    setIsEditingBlog(b.id);
    setBlogTitle(b.title);
    setBlogSummary(b.summary);
    setBlogContent(b.content);
    setBlogAuthor(b.author);
    setBlogReadTime(b.readTime || '5 min read');
    setBlogCategory(b.category || 'Industry News');
    setBlogImage(b.image || '');
  };

  const handleDeleteBlog = async (blogId) => {
    if (!confirm("Are you sure you want to delete this news article?")) return;
    try {
      const res = await fetch(`/api/blogs/${blogId}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        addToast('News article deleted!', 'success');
        fetchBlogs();
      } else {
        alert(data.error || 'Failed deleting article.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Update profile handler
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!profileName || !profileEmail) return;
    setIsUpdatingProfile(true);
    setProfileSuccessMsg('');
    try {
      const res = await fetch(`/api/users/${currentUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profileName,
          email: profileEmail,
          role: profileRole
        })
      });
      const data = await res.json();
      if (data.success && data.user) {
        setCurrentUser(data.user);
        localStorage.setItem('jamkey_user', JSON.stringify(data.user));
        setProfileSuccessMsg('Excellent! Your profile information has been securely updated. 🎉');
        if (addToast) {
          addToast('Profile updated successfully!', 'success');
        }
        setTimeout(() => setProfileSuccessMsg(''), 6000);
      } else {
        alert(data.error || 'Failed updating profile information.');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating user profile credentials in sandbox db.');
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  // Get user specific orders
  const userOrders = adminStats?.orders?.filter(o => o.email.toLowerCase() === currentUser.email.toLowerCase()) || [];

  return (
    <div id="dashboard-page" className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8 items-start animate-in fade-in-50 duration-350">
      
      {/* MOBILE TAB CAROUSEL NAVIGATION - Highly responsive & Vividly Colorful */}
      <div className="block md:hidden bg-gradient-to-tr from-slate-900 via-indigo-950 to-purple-950 p-5 rounded-3xl space-y-4 border-2 border-indigo-500/20 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-pink-500 text-white rounded-full flex items-center justify-center font-black text-sm border border-indigo-400/40 shadow-inner select-none animate-pulse">
              {currentUser.email[0].toUpperCase()}
            </div>
            <div>
              <h4 className="text-xs font-black capitalize leading-none text-white tracking-tight">{currentUser.name || currentUser.email.split('@')[0]}</h4>
              <span className="text-[9px] font-bold tracking-widest text-indigo-300 uppercase">{currentUser.role} Control Panel</span>
            </div>
          </div>
          <button 
            onClick={logoutUser} 
            className="text-[10px] font-black uppercase text-rose-350 bg-rose-500/10 hover:bg-rose-500/20 px-3 py-1.5 rounded-xl border border-rose-500/25 cursor-pointer transition-colors"
          >
            Sign Out
          </button>
        </div>

        {/* Scroll Bar indicators wrapper */}
        <div className="space-y-1">
          <span className="text-[8px] font-black uppercase tracking-wider text-slate-400 block">Workspace Modules:</span>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-indigo-500">
            {isAdmin && (
              <>
                <button
                  onClick={() => setActiveMenu('admin-analytics')}
                  className={`py-2 px-3.5 rounded-xl text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 shrink-0 transition-all border ${
                    activeMenu === 'admin-analytics' 
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-650 text-white border-indigo-400 shadow-md shadow-indigo-500/30' 
                    : 'bg-indigo-900/40 text-indigo-200 border-indigo-500/10 hover:bg-indigo-950/50'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" /> Analytical Cards
                </button>
                <button
                  onClick={() => setActiveMenu('admin-games')}
                  className={`py-2 px-3.5 rounded-xl text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 shrink-0 transition-all border ${
                    activeMenu === 'admin-games' 
                    ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white border-pink-400 shadow-md shadow-pink-500/30' 
                    : 'bg-indigo-900/40 text-indigo-200 border-indigo-500/10 hover:bg-indigo-950/50'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" /> Products
                </button>
                <button
                  onClick={() => setActiveMenu('admin-blogs')}
                  className={`py-2 px-3.5 rounded-xl text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 shrink-0 transition-all border ${
                    activeMenu === 'admin-blogs' 
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white border-emerald-400 shadow-md shadow-emerald-500/30' 
                    : 'bg-indigo-900/40 text-indigo-200 border-indigo-500/10 hover:bg-indigo-950/50'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" /> News ({blogs.length})
                </button>
                <button
                  onClick={() => setActiveMenu('admin-orders')}
                  className={`py-2 px-3.5 rounded-xl text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 shrink-0 transition-all border ${
                    activeMenu === 'admin-orders' 
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-amber-400 shadow-md shadow-amber-500/30' 
                    : 'bg-indigo-900/40 text-indigo-200 border-indigo-500/10 hover:bg-indigo-950/50'
                  }`}
                >
                  <Receipt className="w-3.5 h-3.5" /> Orders
                </button>
                <button
                  onClick={() => setActiveMenu('admin-contacts')}
                  className={`py-2 px-3.5 rounded-xl text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 shrink-0 transition-all border ${
                    activeMenu === 'admin-contacts' 
                    ? 'bg-gradient-to-r from-violet-500 to-fuchsia-600 text-white border-violet-400 shadow-md shadow-violet-500/30' 
                    : 'bg-indigo-900/40 text-indigo-200 border-indigo-500/10 hover:bg-indigo-950/50'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Tickets ({adminStats?.contactMessages?.length || 0})
                </button>
              </>
            )}

            {/* Standard User Buttons */}
            <button
              onClick={() => setActiveMenu('profile')}
              className={`py-2 px-3.5 rounded-xl text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 shrink-0 transition-all border ${
                activeMenu === 'profile' 
                ? 'bg-gradient-to-r from-indigo-500 to-purple-650 text-white border-indigo-400 shadow-md shadow-indigo-500/30' 
                : 'bg-indigo-900/40 text-indigo-200 border-indigo-500/10 hover:bg-indigo-950/50'
              }`}
            >
              <User className="w-3.5 h-3.5" /> My Profile
            </button>
            <button
              onClick={() => setActiveMenu('orders')}
              className={`py-2 px-3.5 rounded-xl text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 shrink-0 transition-all border ${
                activeMenu === 'orders' 
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white border-pink-400 shadow-md shadow-pink-500/30' 
                : 'bg-indigo-900/40 text-indigo-200 border-indigo-500/10 hover:bg-indigo-950/50'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" /> My Orders ({userOrders.length})
            </button>
            <button
              onClick={() => setActiveMenu('wishlist')}
              className={`py-2 px-3.5 rounded-xl text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 shrink-0 transition-all border ${
                activeMenu === 'wishlist' 
                ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white border-red-400 shadow-md shadow-red-500/30' 
                : 'bg-indigo-900/40 text-indigo-200 border-indigo-500/10 hover:bg-indigo-950/50'
              }`}
            >
              <Heart className="w-3.5 h-3.5" /> Wishlist ({wishlist.length})
            </button>
            <button
              onClick={() => setActiveMenu('settings')}
              className={`py-2 px-3.5 rounded-xl text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 shrink-0 transition-all border ${
                activeMenu === 'settings' 
                ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white border-blue-400 shadow-md shadow-blue-500/30' 
                : 'bg-indigo-900/40 text-indigo-200 border-indigo-500/10 hover:bg-indigo-950/50'
              }`}
            >
              <SettingsIcon className="w-3.5 h-3.5" /> Settings
            </button>
          </div>
        </div>
      </div>

      {/* 1. DESKTOP SIDEBAR NAVIGATION ONLY */}
      <aside className="hidden md:block md:col-span-1 bg-white border border-slate-100 p-6 rounded-3xl space-y-6">
        
        {/* Profile Card Header - Premium Gradient Avatar */}
        <div className="text-center space-y-3 pb-6 border-b border-slate-100">
          <div className="relative w-16 h-16 mx-auto select-none">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 opacity-80 blur-xs"></div>
            <div className="relative w-16 h-16 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-950 text-white rounded-full flex items-center justify-center font-black text-xl border-2 border-white/20 shadow-lg">
              {currentUser.email[0].toUpperCase()}
            </div>
            <span className="absolute bottom-0 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full ring-2 ring-emerald-500/30 animate-pulse"></span>
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-850 tracking-tight leading-tight capitalize">
              {currentUser.name || currentUser.email.split('@')[0]}
            </h3>
            <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[8px] font-black tracking-widest text-indigo-705 bg-indigo-50 uppercase border border-indigo-100 shadow-3xs">
              {currentUser.role} Cleared
            </span>
          </div>
        </div>

        {/* Menu selections */}
        <div className="space-y-1.5 text-xs font-semibold">
          
          {/* Admin specific menus */}
          {isAdmin && (
            <>
              <span className="block px-3 text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 select-none">Admin Controls</span>
              <button
                onClick={() => setActiveMenu('admin-analytics')}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
                  activeMenu === 'admin-analytics' 
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-650 text-white shadow-md shadow-indigo-100 font-extrabold scale-102 translation-transform' 
                  : 'text-slate-500 hover:text-slate-905 hover:bg-slate-50'
                }`}
              >
                <LayoutDashboard className="w-4.5 h-4.5 shrink-0" /> Analytical Cards
              </button>
              <button
                onClick={() => setActiveMenu('admin-games')}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
                  activeMenu === 'admin-games' 
                  ? 'bg-gradient-to-r from-pink-500 to-rose-605 text-white shadow-md shadow-pink-100 font-extrabold scale-102 translation-transform' 
                  : 'text-slate-500 hover:text-slate-905 hover:bg-slate-50'
                }`}
              >
                <Plus className="w-4.5 h-4.5 shrink-0" /> Manage Products
              </button>
              <button
                onClick={() => setActiveMenu('admin-blogs')}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
                  activeMenu === 'admin-blogs' 
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-605 text-white shadow-md shadow-emerald-100 font-extrabold scale-102 translation-transform' 
                  : 'text-slate-500 hover:text-slate-905 hover:bg-slate-50'
                }`}
              >
                <BookOpen className="w-4.5 h-4.5 shrink-0" /> Manage News ({blogs.length})
              </button>
              <button
                onClick={() => setActiveMenu('admin-orders')}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
                  activeMenu === 'admin-orders' 
                  ? 'bg-gradient-to-r from-amber-500 to-orange-605 text-white shadow-md shadow-amber-100 font-extrabold scale-102 translation-transform' 
                  : 'text-slate-500 hover:text-slate-905 hover:bg-slate-50'
                }`}
              >
                <Receipt className="w-4.5 h-4.5 shrink-0" /> Manage Orders
              </button>
              <button
                onClick={() => setActiveMenu('admin-contacts')}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
                  activeMenu === 'admin-contacts' 
                  ? 'bg-gradient-to-r from-violet-550 to-fuchsia-605 text-white shadow-md shadow-violet-100 font-extrabold scale-102 translation-transform' 
                  : 'text-slate-500 hover:text-slate-905 hover:bg-slate-50'
                }`}
              >
                <MessageSquare className="w-4.5 h-4.5 shrink-0" /> Support Tickets ({adminStats?.contactMessages?.length || 0})
              </button>
              <div className="h-px bg-slate-100 my-4 select-none"></div>
            </>
          )}

          <span className="block px-3 text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 select-none">User Desk</span>
          <button
            onClick={() => setActiveMenu('profile')}
            className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
              activeMenu === 'profile' 
              ? 'bg-gradient-to-r from-indigo-600 to-purple-650 text-white shadow-md shadow-indigo-100 font-extrabold scale-102 translation-transform' 
              : 'text-slate-500 hover:text-slate-905 hover:bg-slate-50'
            }`}
          >
            <User className="w-4.5 h-4.5 shrink-0" /> My Profile
          </button>
          <button
            onClick={() => setActiveMenu('orders')}
            className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
              activeMenu === 'orders' 
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-100 font-extrabold scale-102 translation-transform' 
              : 'text-slate-500 hover:text-slate-905 hover:bg-slate-50'
            }`}
          >
            <ShoppingBag className="w-4.5 h-4.5 shrink-0" /> My Orders ({userOrders.length})
          </button>
          <button
            onClick={() => setActiveMenu('wishlist')}
            className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
              activeMenu === 'wishlist' 
              ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-100 font-extrabold scale-102 translation-transform' 
              : 'text-slate-500 hover:text-slate-905 hover:bg-slate-50'
            }`}
          >
            <Heart className="w-4.5 h-4.5 shrink-0" /> Wishlist ({wishlist.length})
          </button>
          <button
            onClick={() => setActiveMenu('settings')}
            className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer ${
              activeMenu === 'settings' 
              ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-md shadow-blue-105 font-extrabold scale-102 translation-transform' 
              : 'text-slate-500 hover:text-slate-905 hover:bg-slate-50'
            }`}
          >
            <SettingsIcon className="w-4.5 h-4.5 shrink-0" /> Settings
          </button>

          <button
            onClick={logoutUser}
            className="w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 text-rose-500 hover:bg-rose-50 cursor-pointer pt-4 border-t border-slate-100 mt-4 transition-colors"
          >
            Sign out
          </button>
        </div>

      </aside>

      {/* 2. DYNAMIC WORKSPACE BOARD (3 column width) */}
      <main className="md:col-span-3 bg-gradient-to-tr from-slate-50 via-purple-50/20 to-orange-50/20 border-2 border-indigo-100 p-4 sm:p-8 rounded-[24px] sm:rounded-[32px] shadow-xl overflow-hidden relative">
        
        {/* Colorful glowing backgrounds for Dashboard Workspace Body - Vibrant Orange, Pink, Teal and Purple */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl pointer-events-none animate-pulse duration-4000"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-400/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl pointer-events-none duration-3000"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-violet-500/15 rounded-full blur-3xl pointer-events-none"></div>
        
        {/* Floating color accent indicators */}
        <span className="absolute top-5 right-5 pointer-events-none flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
        </span>
        
        {/* A. ADMIN MODULE: ANALYTICS CARDS & Monthly Charts (Responsive pure SVG/Canvas) */}
        {activeMenu === 'admin-analytics' && isAdmin && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">System Performance Summary</h2>
            
            {/* Analytics Metric Cards Grid - Stunning Vibrant 4-Colors Blocks Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: <DollarSign className="w-5 h-5 text-white animate-pulse" />, title: "Gross Revenues", num: adminStats?.stats?.totalRevenue ? `$${adminStats.stats.totalRevenue.toFixed(2)}` : "$19.99", color: "from-orange-500 via-orange-600 to-amber-500", tag: "ARCADE" },
                { icon: <Briefcase className="w-5 h-5 text-white" />, title: "Active Catalog", num: adminStats?.stats?.gamesCount || games.length, color: "from-pink-500 via-pink-600 to-rose-600", tag: "STRATEGY" },
                { icon: <ShoppingBag className="w-5 h-5 text-white" />, title: "CD-Keys Cleared", num: adminStats?.stats?.totalSalesCount || 1, color: "from-teal-400 via-teal-500 to-emerald-500", tag: "ACTION" },
                { icon: <Users className="w-5 h-5 text-white" />, title: "Gamer Database", num: adminStats?.stats?.usersCount || 2, color: "from-violet-600 via-purple-650 to-indigo-750", tag: "SHOW ALL" }
              ].map((m, idx) => (
                <div key={idx} className={`p-5 rounded-[24px] bg-gradient-to-tr ${m.color} text-white flex flex-col justify-between h-36 hover:scale-[1.03] active:scale-98 transition-all duration-300 relative overflow-hidden group shadow-lg`}>
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <div className="flex items-center justify-between relative z-10">
                    <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center shrink-0 shadow-inner">
                      {m.icon}
                    </div>
                    {/* Circle Arrow mirroring the picture */}
                    <div className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-all duration-300">
                      <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>

                  <div className="relative z-10">
                    <span className="text-[9px] font-black text-white/80 uppercase tracking-widest block leading-none mb-1">{m.tag || m.title}</span>
                    <strong className="text-lg font-black text-white block mb-0.5 tracking-tight uppercase leading-none">{m.num}</strong>
                    <span className="text-[8px] text-white/70 block uppercase tracking-wider font-extrabold">{m.title}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Monthly gross Revenue Chart (Hand-crafted gorgeous responsive SVG - zero react-19 build risk!) */}
            <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-6 text-white space-y-4 shadow-xl border border-indigo-900/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>
              
              <span className="text-xs font-black text-cyan-300 uppercase tracking-widest flex items-center gap-1.5 relative z-10">
                <TrendingUp className="w-4 h-4 text-pink-400 animate-pulse" /> Revenue Growth Index
              </span>
              
              <div className="h-56 w-full flex items-end justify-between gap-2.5 pt-6 select-none relative z-10">
                {/* Simulated vertical chart limits */}
                <div className="absolute left-0 top-0 bottom-0 text-[9px] font-black text-slate-500 flex flex-col justify-between pointer-events-none pr-4 font-mono">
                  <span>$100</span>
                  <span>$50</span>
                  <span>$0</span>
                </div>

                {/* Simulated bars matching monthly increments */}
                {[
                  { month: "Jan", val: 32, fill: "from-indigo-400 to-indigo-600" },
                  { month: "Feb", val: 54, fill: "from-violet-400 to-purple-600" },
                  { month: "Mar", val: 42, fill: "from-rose-400 to-pink-650" },
                  { month: "Apr", val: 78, fill: "from-emerald-400 to-teal-650" },
                  { month: "May", val: 95, fill: "from-cyan-400 via-indigo-500 to-pink-500" }
                ].map((item, id) => (
                  <div key={id} className="flex-1 flex flex-col items-center gap-2 group relative z-10">
                    <div
                      style={{ height: `${item.val * 1.5}px` }}
                      className={`w-full max-w-[40px] rounded-t-lg bg-gradient-to-t ${item.fill} transition-all duration-500 transform origin-bottom hover:brightness-110 shadow-lg shadow-black/20`}
                    >
                      {/* Tooltip on hover */}
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 border border-slate-700 text-cyan-300 font-bold font-mono text-[9px] px-1.5 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ${item.val}
                      </span>
                    </div>
                    <span className="text-[10px] font-extrabold text-slate-400 group-hover:text-cyan-300 transition-colors uppercase tracking-wider">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* B. ADMIN MODULE: MANAGE PRODUCTS CATALOGS */}
        {activeMenu === 'admin-games' && isAdmin && (
          <div className="space-y-8 animate-in fade-in-30">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Product Activations Catalog</h2>
            
            {/* Create or Edit Game Form */}
            <form onSubmit={handleAddOrEditGame} className="bg-gradient-to-tr from-indigo-50 via-purple-50/70 to-pink-50/60 border-2 border-indigo-100 p-6 sm:p-8 rounded-3xl space-y-4 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-pink-400/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <span className="text-xs font-black text-indigo-800 uppercase tracking-widest block pb-2 border-b border-indigo-150">
                {isEditingGame ? "Edit Selected CD-Key" : "Register New Game Activations"}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Game Title</label>
                  <input
                    type="text"
                    required
                    value={gameTitle}
                    onChange={(e) => setGameTitle(e.target.value)}
                    placeholder="e.g. Call of Duty: Black Ops 5"
                    className="w-full bg-white text-xs px-4 py-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Retail Wholesale Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={gamePrice}
                    onChange={(e) => setGamePrice(e.target.value)}
                    placeholder="e.g. 29.99"
                    className="w-full bg-white text-xs px-4 py-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Hardware Platform</label>
                  <select
                    value={gamePlatform}
                    onChange={(e) => setGamePlatform(e.target.value)}
                    className="w-full bg-white text-xs py-3 px-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs cursor-pointer"
                  >
                    <option value="Xbox One">Xbox One</option>
                    <option value="PlayStation">PlayStation</option>
                    <option value="PC">PC Key</option>
                    <option value="Steam">Steam Key</option>
                    <option value="Origin">Origin Key</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Genre category</label>
                  <select
                    value={gameCategory}
                    onChange={(e) => setGameCategory(e.target.value)}
                    className="w-full bg-white text-xs py-3 px-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs cursor-pointer"
                  >
                    <option value="Action">Action</option>
                    <option value="Strategy">Strategy</option>
                    <option value="Arcade">Arcade</option>
                    <option value="RPG">RPG Story</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Upload Game Cover / Image File</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setGameImage(reader.result);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full bg-white text-xs px-3 py-2 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 outline-none text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer shadow-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Or Image URL</label>
                  <input
                    type="text"
                    value={gameImage}
                    onChange={(e) => setGameImage(e.target.value)}
                    placeholder="e.g. /images/1.jpeg or https://..."
                    className="w-full bg-white text-xs px-4 py-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs"
                  />
                </div>
              </div>

              {gameImage && (
                <div className="mt-2 p-2 bg-white/50 rounded-2xl border border-indigo-50 inline-block">
                  <span className="text-[9px] text-slate-400 font-bold block mb-1">Uploaded Image Preview:</span>
                  <img src={gameImage} alt="Cover Preview" className="h-24 w-32 object-cover rounded-xl shadow-xs" />
                </div>
              )}

              <div className="space-y-1 text-xs font-semibold">
                <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Product Description overview</label>
                <textarea
                  value={gameDesc}
                  onChange={(e) => setGameDesc(e.target.value)}
                  placeholder="Insert official storyline lore or specifications summaries..."
                  rows="3"
                  className="w-full bg-white text-xs p-4 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-semibold text-slate-700 shadow-xs resize-none"
                ></textarea>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:brightness-110 text-white font-extrabold text-xs py-3 px-6 rounded-xl cursor-pointer transition-all shadow-md active:scale-98"
                >
                  {isEditingGame ? "Update Key Profile" : "Register Game Item"}
                </button>
                {isEditingGame && (
                  <button
                    type="button"
                    onClick={() => { setIsEditingGame(null); setGameTitle(''); setGamePrice(''); setGameDesc(''); }}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-extrabold text-xs py-3 px-5 rounded-xl cursor-pointer transition-colors"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            {/* List admin table games */}
            <div className="space-y-4">
              <span className="text-[10px] font-black uppercase text-slate-450 tracking-wider">Product Inventory Stream</span>
              <div className="overflow-hidden rounded-2xl border border-indigo-100 shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-500 border-collapse">
                    <thead>
                      <tr className="bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-800 text-white text-[10px] uppercase font-black tracking-widest border-b border-indigo-900">
                        <th className="py-3 px-4">Title</th>
                        <th className="py-3 px-4">Platform</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Price</th>
                        <th className="py-3 px-4 text-center">Controls</th>
                      </tr>
                    </thead>
                  <tbody>
                    {(adminStats?.games || games).map((g) => (
                      <tr key={g.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-3.5 px-4 font-bold text-slate-800 truncate max-w-[200px]">{g.title}</td>
                        <td className="py-3 px-4 capitalize font-semibold">{g.platform}</td>
                        <td className="py-3 px-4 capitalize font-semibold">{g.category}</td>
                        <td className="py-3 px-4 font-black text-rose-500">${g.price.toFixed(2)}</td>
                        <td className="py-3 px-4 text-center flex items-center justify-center gap-2">
                          <button
                            onClick={() => startEditGame(g)}
                            className="p-1.5 hover:bg-indigo-50 text-indigo-600 rounded-lg"
                            title="Edit game profile"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteGame(g.id)}
                            className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg"
                            title="Delete game item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      )}

        {/* BLOGS ADMINISTRATION MODULE: MANAGE CHRONICLES */}
        {activeMenu === 'admin-blogs' && isAdmin && (
          <div className="space-y-8 animate-in fade-in-30">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Chronicle News & Blogs Manager</h2>

            {/* Create or Edit Blog Form */}
            <form onSubmit={handleAddOrEditBlog} className="bg-gradient-to-tr from-indigo-50 via-purple-50/70 to-pink-50/60 border-2 border-indigo-100 p-6 sm:p-8 rounded-3xl space-y-4 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-pink-400/10 rounded-full blur-2xl pointer-events-none"></div>

              <span className="text-xs font-black text-indigo-800 uppercase tracking-widest block pb-2 border-b border-indigo-150">
                {isEditingBlog ? "Edit Selected Chronicle News" : "Write New News Article"}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">News Title</label>
                  <input
                    type="text"
                    required
                    value={blogTitle}
                    onChange={(e) => setBlogTitle(e.target.value)}
                    placeholder="e.g. Next-Gen Gaming Trends in 2026"
                    className="w-full bg-white text-xs px-4 py-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Author Name</label>
                  <input
                    type="text"
                    required
                    value={blogAuthor}
                    onChange={(e) => setBlogAuthor(e.target.value)}
                    placeholder="e.g. Elena Rostov"
                    className="w-full bg-white text-xs px-4 py-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">News Category</label>
                  <select
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    className="w-full bg-white text-xs py-3 px-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs cursor-pointer"
                  >
                    <option value="Industry News">Industry News</option>
                    <option value="Guides & Tips font-bold">Guides & Tips</option>
                    <option value="Game Lore">Game Lore</option>
                    <option value="Update Changelog">Update Changelog</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Read Time Indicator</label>
                  <input
                    type="text"
                    required
                    value={blogReadTime}
                    onChange={(e) => setBlogReadTime(e.target.value)}
                    placeholder="e.g. 5 min read"
                    className="w-full bg-white text-xs px-4 py-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Chronicle Image Upload</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setBlogImage(reader.result);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full bg-white text-[10px] px-3 py-1.5 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 outline-none text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer shadow-xs"
                  />
                </div>
              </div>

              <div className="space-y-1 text-xs font-semibold">
                <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Or Image URL Optionally</label>
                <input
                  type="text"
                  value={blogImage}
                  onChange={(e) => setBlogImage(e.target.value)}
                  placeholder="e.g. https://images.unsplash.com/photo-... or Base64 format"
                  className="w-full bg-white text-xs px-4 py-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-bold text-slate-700 shadow-xs"
                />
              </div>

              {blogImage && (
                <div className="mt-2 p-2 bg-white/55 rounded-2xl border border-indigo-50 inline-block animate-in zoom-in-95">
                  <span className="text-[9px] text-slate-400 font-bold block mb-1">Uploaded Image Preview:</span>
                  <img src={blogImage} alt="News Cover" className="h-24 w-36 object-cover rounded-xl shadow-md border border-slate-100" />
                </div>
              )}

              <div className="space-y-1 text-xs font-semibold">
                <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Short Summary (Used in general feed)</label>
                <input
                  type="text"
                  required
                  value={blogSummary}
                  onChange={(e) => setBlogSummary(e.target.value)}
                  placeholder="Provide a clickworthy subtitle snippet summaries..."
                  className="w-full bg-white text-xs px-4 py-3 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-semibold text-slate-700 shadow-xs"
                />
              </div>

              <div className="space-y-1 text-xs font-semibold">
                <label className="text-[10px] text-slate-500 font-extrabold uppercase block">Detailed Chronicle Content</label>
                <textarea
                  required
                  value={blogContent}
                  onChange={(e) => setBlogContent(e.target.value)}
                  placeholder="Insert the full blog/news story and markdown-styled text paragraphs..."
                  rows="6"
                  className="w-full bg-white text-xs p-4 rounded-xl border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-600 outline-none font-medium text-slate-700 shadow-xs"
                ></textarea>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:brightness-110 text-white font-extrabold text-xs py-3 px-6 rounded-xl cursor-pointer transition-all shadow-md active:scale-98"
                >
                  {isEditingBlog ? "Update News Post" : "Publish News Post"}
                </button>
                {(isEditingBlog || blogTitle) && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditingBlog(null);
                      setBlogTitle('');
                      setBlogSummary('');
                      setBlogContent('');
                      setBlogAuthor('');
                      setBlogReadTime('5 min read');
                      setBlogCategory('Industry News');
                      setBlogImage('');
                    }}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-extrabold text-xs py-3 px-5 rounded-xl cursor-pointer transition-colors"
                  >
                    Clear Form
                  </button>
                )}
              </div>
            </form>

            {/* List admin table blog articles */}
            <div className="space-y-4">
              <span className="text-[10px] font-black uppercase text-slate-450 tracking-wider">Historical News Stream ({blogs.length})</span>
              <div className="overflow-hidden rounded-2xl border border-indigo-100 shadow-xs">
                <div className="overflow-x-auto overflow-y-auto max-h-[500px]">
                  <table className="w-full text-left text-xs text-slate-500 border-collapse">
                    <thead>
                      <tr className="bg-gradient-to-r from-purple-700 via-indigo-700 to-slate-800 text-white text-[10px] uppercase font-black tracking-widest border-b border-indigo-900">
                        <th className="py-3 px-4">Cover</th>
                        <th className="py-3 px-4">Title</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Author</th>
                        <th className="py-3 px-4 text-center">Controls</th>
                      </tr>
                    </thead>
                    <tbody>
                      {blogs.map((b) => (
                        <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                          <td className="py-2.5 px-4">
                            {b.image ? (
                              <img src={b.image} alt={b.title} className="w-12 h-9 object-cover rounded-lg border border-slate-200 shadow-xs" referrerPolicy="no-referrer" />
                            ) : (
                              <div className="w-12 h-9 bg-slate-100 text-[9px] font-bold text-slate-400 flex items-center justify-center rounded-lg">No cover</div>
                            )}
                          </td>
                          <td className="py-3 px-4 font-bold text-slate-800 truncate max-w-[200px]">{b.title}</td>
                          <td className="py-3 px-4 capitalize font-semibold">{b.category}</td>
                          <td className="py-3 px-4 capitalize font-semibold text-slate-600">{b.author}</td>
                          <td className="py-3 px-4 text-center flex items-center justify-center gap-1.5 mt-1">
                            <button
                              onClick={() => startEditBlog(b)}
                              className="p-1.5 hover:bg-indigo-50 text-indigo-600 rounded-lg"
                              title="Edit news post"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteBlog(b.id)}
                              className="p-1.5 hover:bg-rose-50 text-rose-600 rounded-lg"
                              title="Delete news item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* C. ADMIN MODULE: MANAGE SYSTEM ORDERS */}
        {activeMenu === 'admin-orders' && isAdmin && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">System Global Invoices</h2>

            <div className="overflow-hidden rounded-2xl border border-indigo-100 shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-500 border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white text-[10px] uppercase font-black tracking-widest border-b border-emerald-950">
                      <th className="py-3 px-4">Invoice ID</th>
                      <th className="py-3 px-4">Purchaser Email</th>
                      <th className="py-3 px-4">Total Bill</th>
                      <th className="py-3 px-4">Invoice Date</th>
                      <th className="py-3 px-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(adminStats?.orders || []).map((o) => (
                      <tr key={o.id} className="border-b border-indigo-50 hover:bg-indigo-50/20">
                        <td className="py-3.5 px-4 font-bold text-slate-800 font-mono">{o.id}</td>
                        <td className="py-3 px-4 font-semibold text-slate-600">{o.email}</td>
                        <td className="py-3 px-4 font-black text-rose-500">${o.total?.toFixed(2)}</td>
                        <td className="py-3 px-4 font-semibold">{new Date(o.createdAt).toLocaleDateString()}</td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-block px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase rounded border border-emerald-200 shadow-xs animate-pulse">
                            {o.paymentStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Support contacts manager for Admin */}
        {activeMenu === 'admin-contacts' && isAdmin && (
          <div className="space-y-6 animate-in fade-in-30">
            <div className="flex items-center justify-between pb-3 border-b border-indigo-100">
              <h2 className="text-xl font-black text-slate-800 tracking-tight">Active Support Tickets</h2>
              <span className="text-xs font-black text-pink-650 bg-pink-50 border border-pink-100 px-3.5 py-1.5 rounded-full font-mono uppercase tracking-wider">
                {adminStats?.contactMessages?.length || 0} Open Tickets
              </span>
            </div>

            {(!adminStats?.contactMessages || adminStats.contactMessages.length === 0) ? (
              <div className="py-16 text-center text-indigo-400 space-y-3 bg-indigo-50/20 rounded-3xl border border-dashed border-indigo-200">
                <MessageSquare className="w-12 h-12 text-indigo-200 mx-auto animate-pulse" />
                <p className="font-semibold text-xs text-indigo-805">No support messages or contact requests registered yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {adminStats.contactMessages.map((msg) => (
                  <div key={msg.id} className="p-6 border-2 border-indigo-100 rounded-[24px] bg-gradient-to-tr from-indigo-55/5 via-purple-55/5 to-pink-55/10 hover:border-indigo-300 hover:shadow-md transition-all space-y-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-300/10 rounded-full blur-xl pointer-events-none"></div>
                    <button
                      onClick={async () => {
                        if (!confirm("Are you sure you want to resolve/delete this support ticket?")) return;
                        try {
                          const res = await fetch(`/api/contact/${msg.id}`, { method: 'DELETE' });
                          const data = await res.json();
                          if (data.success) {
                            fetchDashboardStats();
                          }
                        } catch (err) {
                          console.error("Failed to delete support message:", err);
                        }
                      }}
                      className="absolute top-6 right-6 text-xs text-rose-550 hover:bg-rose-50 hover:text-rose-700 font-extrabold px-3 py-1.5 rounded-xl border border-rose-100 transition-colors cursor-pointer"
                    >
                      Resolve & Delete
                    </button>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pb-2 border-b border-indigo-100 pr-32">
                      <div>
                        <span className="text-[10px] uppercase font-black text-indigo-500 block leading-none mb-1">User Details</span>
                        <p className="text-xs font-black text-slate-800">{msg.name} <span className="font-mono text-indigo-500 font-bold">&lt;msg.email: {msg.email}&gt;</span></p>
                      </div>
                      <div className="hidden sm:block w-px h-6 bg-indigo-150"></div>
                      <div>
                        <span className="text-[10px] uppercase font-black text-indigo-300 block leading-none mb-1 font-mono">Registered At</span>
                        <p className="text-xs text-slate-500 font-bold">{new Date(msg.createdAt).toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase font-black text-indigo-500 block leading-none">Subject</span>
                      <h4 className="text-xs font-black text-slate-850 tracking-tight">{msg.subject || "No Subject provided"}</h4>
                    </div>

                    <div className="p-4 bg-white/90 rounded-xl border border-indigo-100/65 text-xs font-medium text-slate-650 whitespace-pre-wrap leading-relaxed shadow-xs">
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* D. USER MODULE: MY PROFILE */}
        {activeMenu === 'profile' && (() => {
          const totalKeysPurchased = userOrders.reduce((sum, ord) => sum + (ord.items?.length || 0), 0);
          const totalSpent = userOrders.reduce((sum, ord) => sum + (ord.total || 0), 0);
          
          return (
            <div className="space-y-8 animate-in fade-in-50 duration-500" id="profile-container">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-800 tracking-tight">Gamer Profile Panel</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Manage your credentials and gaming catalog analytics.</p>
                </div>
                <span className="self-start sm:self-auto px-3.5 py-1.5 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-100 inline-flex items-center gap-1.5 shadow-xs uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                  Account Secured
                </span>
              </div>

              {/* Colorful Hero Profile Card */}
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-tr from-indigo-950 via-slate-900 to-purple-950 p-6 sm:p-8 text-white shadow-xl">
                {/* Background ambient lighting effects */}
                <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-44 h-44 bg-pink-500/10 rounded-full blur-3xl"></div>
                
                <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                  {/* Dynamic Gradient Avatar Container */}
                  <div className="relative shrink-0">
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 via-pink-400 to-amber-400 opacity-75 blur-xs"></div>
                    <div className="relative w-16 h-16 rounded-full bg-slate-800 border-2 border-white/20 flex items-center justify-center font-black text-2xl text-white select-none">
                      {currentUser.email[0].toUpperCase()}
                    </div>
                  </div>

                  <div className="space-y-2 text-center sm:text-left">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <h3 className="text-lg font-extrabold text-white tracking-tight capitalize">
                        {currentUser.name || currentUser.email.split('@')[0]}
                      </h3>
                      <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 uppercase tracking-wide">
                        {currentUser.role} Level
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 font-medium leading-none">{currentUser.email}</p>
                    <div className="pt-2 text-[10px] text-slate-400 font-mono tracking-wider flex items-center justify-center sm:justify-start gap-1">
                      <span>MEMBER_ID:</span>
                      <span className="text-cyan-300 font-bold">{currentUser.id}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Colorful Stat Badges Block */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Stat 1: Total Keys */}
                <div className="p-5 rounded-2xl bg-cyan-50/50 border border-cyan-150/45 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500 text-white flex items-center justify-center shadow-md shadow-cyan-100 shrink-0">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-cyan-600 block uppercase tracking-wider leading-none mb-1">CD-Keys Owned</span>
                    <strong className="text-base font-black text-slate-800 leading-none">{totalKeysPurchased} Activations</strong>
                  </div>
                </div>

                {/* Stat 2: Wishlist Counts */}
                <div className="p-5 rounded-2xl bg-pink-50/50 border border-pink-150/45 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-pink-500 text-white flex items-center justify-center shadow-md shadow-pink-100 shrink-0">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-pink-600 block uppercase tracking-wider leading-none mb-1">My Wishlist</span>
                    <strong className="text-base font-black text-slate-800 leading-none">{wishlist.length} Items</strong>
                  </div>
                </div>

                {/* Stat 3: Total Spends */}
                <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-150/45 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-100 shrink-0">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-emerald-600 block uppercase tracking-wider leading-none mb-1">Total Spent</span>
                    <strong className="text-base font-black text-slate-800 leading-none">${totalSpent.toFixed(2)}</strong>
                  </div>
                </div>
              </div>

              {/* Interactive Update Profile Form */}
              <form onSubmit={handleUpdateProfile} className="bg-gradient-to-tr from-indigo-50 via-purple-50/70 to-pink-50/65 p-6 sm:p-8 rounded-[24px] border-2 border-indigo-100 space-y-6 shadow-md relative overflow-hidden">
                {/* Neon backdrop glow circles */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-pink-400/10 rounded-full blur-2xl pointer-events-none"></div>
                
                <div className="flex items-center justify-between border-b border-indigo-100 pb-3 relative z-10">
                  <span className="text-xs uppercase font-black tracking-widest text-indigo-950">
                    Interactive Account Settings
                  </span>
                  <span className="text-[10px] text-pink-550 font-mono font-black uppercase tracking-widest">Editable Fields</span>
                </div>

                {profileSuccessMsg && (
                  <div className="p-4 rounded-xl bg-emerald-500/95 text-white text-xs font-black flex items-center gap-2 animate-bounce shadow-md">
                    <CheckCircle className="w-5 h-5 text-white shrink-0 animate-spin" />
                    <span>{profileSuccessMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-semibold text-slate-700 relative z-10">
                  <div className="space-y-2">
                    <label htmlFor="p-name" className="text-[10px] font-extrabold text-slate-500 uppercase block tracking-wider">Gamer Handle / Name</label>
                    <input 
                      id="p-name"
                      type="text" 
                      value={profileName} 
                      onChange={e => setProfileName(e.target.value)}
                      required
                      placeholder="e.g. LiquidGamer" 
                      className="w-full text-xs font-bold bg-white/95 border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-550 focus:bg-white focus:ring-4 focus:ring-indigo-100 px-4 py-3 rounded-xl outline-none transition-all text-slate-800 shadow-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="p-email" className="text-[10px] font-extrabold text-slate-500 uppercase block tracking-wider">Verified Signature Email</label>
                    <input 
                      id="p-email"
                      type="email" 
                      value={profileEmail} 
                      onChange={e => setProfileEmail(e.target.value)}
                      required
                      placeholder="e.g. elite@gamers.com" 
                      className="w-full text-xs font-bold bg-white/95 border-2 border-indigo-50 hover:border-indigo-100 focus:border-indigo-550 focus:bg-white focus:ring-4 focus:ring-indigo-100 px-4 py-3 rounded-xl outline-none transition-all text-slate-800 shadow-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-slate-500 uppercase block tracking-wider">Clearance privilege tier</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setProfileRole('user')}
                        className={`py-2 rounded-xl font-black text-xs border cursor-pointer transition-all ${profileRole === 'user' ? 'bg-gradient-to-r from-slate-900 to-slate-850 border-slate-900 text-white shadow-xs' : 'bg-white border-2 border-indigo-50 hover:border-indigo-100 text-slate-650 hover:bg-slate-100'}`}
                      >
                        User Clearance
                      </button>
                      <button
                        type="button"
                        onClick={() => setProfileRole('admin')}
                        className={`py-2 rounded-xl font-black text-xs border cursor-pointer transition-all ${profileRole === 'admin' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-600 text-white shadow-md shadow-indigo-100' : 'bg-white border-2 border-indigo-50 hover:border-indigo-100 text-slate-650 hover:bg-slate-100'}`}
                      >
                        Admin Privilege
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold text-slate-500 uppercase block tracking-wider">Active Sandbox System Mode</span>
                    <div className="w-full bg-white/95 p-3 rounded-xl border-2 border-indigo-50 text-slate-750 font-black flex items-center gap-2 select-none h-[42px] shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse shrink-0"></span>
                      Standard Desktop Sandbox Client
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-indigo-100 flex justify-end relative z-10">
                  <button
                    type="submit"
                    disabled={isUpdatingProfile}
                    className="cursor-pointer bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:brightness-110 text-white font-extrabold text-xs px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-md disabled:opacity-50 active:scale-98"
                  >
                    <Save className="w-4 h-4 text-white" />
                    {isUpdatingProfile ? 'Saving Changes...' : 'Save Configuration Profile'}
                  </button>
                </div>
              </form>
            </div>
          );
        })()}

        {/* E. USER MODULE: MY KEY ORDERS */}
        {activeMenu === 'orders' && (
          <div className="space-y-6 animate-in fade-in-30">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Purchased CD-Keys</h2>
            
            {userOrders.length === 0 ? (
              <div className="py-16 text-center text-indigo-400 space-y-3 bg-indigo-50/20 rounded-3xl border border-dashed border-indigo-200">
                <Gamepad2 className="w-12 h-12 text-indigo-350 mx-auto animate-pulse" />
                <p className="font-semibold text-xs text-indigo-805">No successful activation invoices registered yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {userOrders.map((o) => (
                  <div key={o.id} className="p-6 border-2 border-indigo-100 rounded-3xl bg-gradient-to-tr from-indigo-50/40 via-purple-50/20 to-pink-50/30 hover:border-indigo-300 transition-all space-y-3 shadow-xs">
                    <div className="flex items-center justify-between text-[10px] uppercase text-indigo-500 font-black tracking-widest pb-3 border-b border-indigo-100">
                      <span>Invoice: {o.id}</span>
                      <span>Order Date: {new Date(o.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="space-y-2.5 text-xs pt-1">
                      {o.items?.map((item, idx) => (
                        <div key={idx} className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-slate-850 font-bold gap-2">
                          <span className="truncate max-w-[280px] text-slate-800 font-extrabold">{item.title}</span>
                          <span className="font-mono text-[10px] px-3 py-1.5 bg-gradient-to-r from-pink-500 to-indigo-600 hover:brightness-110 text-white rounded-xl select-all font-black shadow-xs text-center border-b-2 border-indigo-900 tracking-widest">
                            KEY-{item.gameId.toUpperCase()}-{Math.round(item.price * idx || 1234)}-JKEY
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="text-right text-xs pt-2 border-t border-indigo-100/60">
                      <span className="text-slate-500 font-extrabold uppercase text-[10px] tracking-wider">Total Paid: </span>
                      <strong className="text-rose-550 font-black text-sm">${o.total?.toFixed(2)}</strong>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* F. USER MODULE: WISHLIST */}
        {activeMenu === 'wishlist' && (
          <div className="space-y-6 animate-in fade-in-30">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">My Wishlisted Activations</h2>
            
            {wishlist.length === 0 ? (
              <div className="py-16 text-center text-pink-400 space-y-3 bg-pink-50/20 rounded-3xl border border-dashed border-pink-200">
                <Heart className="w-12 h-12 text-pink-350 mx-auto animate-pulse" />
                <p className="font-semibold text-xs text-pink-805">No entries. Save games while browsing explore shelves!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {games
                  .filter(g => wishlist.includes(g.id))
                  .map((game) => (
                    <div key={game.id} className="p-5 border-2 border-rose-100/70 hover:border-rose-300 rounded-3xl flex items-center justify-between gap-4 bg-gradient-to-tr from-pink-50/40 via-purple-55/10 to-indigo-55/20 shadow-xs transition-all hover:shadow-md">
                      <div className="min-w-0">
                        <h4 className="text-xs font-black text-slate-800 truncate">{game.title}</h4>
                        <span className="text-sm font-black text-rose-550 uppercase">${game.price}</span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => setViewParams('product-details', game.id)}
                          className="px-3 py-2 bg-white text-[10px] font-black uppercase text-indigo-700 rounded-xl border border-indigo-100 hover:bg-indigo-50 transition-colors shadow-2xs"
                        >
                          View
                        </button>
                        <button
                          onClick={() => addToCart(game)}
                          className="px-3.5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-110 text-white text-[10px] font-black uppercase rounded-xl transition-all shadow-xs"
                        >
                          Buy
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* G. USER MODULE: SETTINGS */}
        {activeMenu === 'settings' && (
          <div className="space-y-6 animate-in fade-in-30 text-xs font-semibold">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">Security & Settings</h2>
            
            <div className="p-6 border-2 border-indigo-150 rounded-3xl bg-gradient-to-tr from-indigo-50 via-purple-50/40 to-pink-50/40 space-y-4 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-pink-400/10 rounded-full blur-2xl pointer-events-none"></div>
              <span className="text-[10px] uppercase font-black text-indigo-805 tracking-wider font-mono">Preferences Gate</span>
              
              <div className="space-y-3.5 text-slate-750 relative z-10 pt-1">
                <div className="flex items-center gap-2.5 p-3.5 bg-white/90 rounded-2xl border border-indigo-100 shadow-3xs hover:border-indigo-300 transition-all select-none">
                  <input type="checkbox" id="email-notif" defaultChecked className="w-4.5 h-4.5 accent-indigo-600 rounded text-indigo-600 cursor-pointer" />
                  <label htmlFor="email-notif" className="cursor-pointer font-black text-slate-705">Notify via Email on rapid flash deals catalog drops</label>
                </div>
                <div className="flex items-center gap-2.5 p-3.5 bg-white/90 rounded-2xl border border-indigo-100 shadow-3xs hover:border-indigo-300 transition-all select-none">
                  <input type="checkbox" id="alert-notif" defaultChecked className="w-4.5 h-4.5 accent-indigo-600 rounded text-indigo-600 cursor-pointer" />
                  <label htmlFor="alert-notif" className="cursor-pointer font-black text-slate-705">Bind system alerts to standard wholesale activation rates updates</label>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 italic">User settings alterations save dynamically inside regional platform sessions.</p>
          </div>
        )}

      </main>

    </div>
  );
}
