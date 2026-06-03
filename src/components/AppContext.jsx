import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('jamkey_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentView, setCurrentView] = useState('home');
  const [selectedGameId, setSelectedGameId] = useState(null);
  const [globalSearch, setGlobalSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0); // e.g. 20 for 20%
  const [games, setGames] = useState([]);
  const [loadingGames, setLoadingGames] = useState(false);

  // Sync cart and wishlist from DB upon user changes
  useEffect(() => {
    if (currentUser && currentUser.email) {
      // Fetch cart
      fetch(`/api/cart/${encodeURIComponent(currentUser.email)}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.cart) {
            setCart(data.cart);
          }
        })
        .catch(err => console.error("Error fetching cart:", err));

      // Fetch wishlist
      fetch(`/api/wishlist/${encodeURIComponent(currentUser.email)}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.wishlist) {
            setWishlist(data.wishlist);
          }
        })
        .catch(err => console.error("Error fetching wishlist:", err));
    } else {
      // Local storage fallback for anonymous sessions
      const savedCart = localStorage.getItem('jamkey_anon_cart');
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWish = localStorage.getItem('jamkey_anon_wishlist');
      if (savedWish) setWishlist(JSON.parse(savedWish));
    }
  }, [currentUser]);

  // Fetch games catalog on mount or when trigger changes
  const fetchGames = (filters = {}) => {
    setLoadingGames(true);
    const queryParams = new URLSearchParams(filters).toString();
    fetch(`/api/games?${queryParams}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setGames(data.games);
        }
      })
      .catch(err => console.error("Error fetching games list:", err))
      .finally(() => setLoadingGames(false));
  };

  useEffect(() => {
    fetchGames();
  }, []);

  // Sync cart to server on state change
  const updateCartState = async (newCart) => {
    setCart(newCart);
    if (currentUser?.email) {
      try {
        await fetch(`/api/cart/${encodeURIComponent(currentUser.email)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cartItems: newCart })
        });
      } catch (e) {
        console.error("Failed to sync cart to server:", e);
      }
    } else {
      localStorage.setItem('jamkey_anon_cart', JSON.stringify(newCart));
    }
  };

  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Add Item to cart
  const addToCart = (game, quantity = 1) => {
    const existing = cart.find(item => item.gameId === game.id);
    let newCart;
    if (existing) {
      newCart = cart.map(item =>
        item.gameId === game.id ? { ...item, quantity: item.quantity + quantity } : item
      );
    } else {
      newCart = [...cart, {
        gameId: game.id,
        title: game.title,
        price: game.price,
        platform: game.platform,
        image: game.image,
        quantity: quantity
      }];
    }
    updateCartState(newCart);
    addToast(`"${game.title}" has been successfully added to your cart! 🛒 ✨`, 'success');
  };

  const updateCartQty = (gameId, quantity) => {
    if (quantity <= 0) {
      const newCart = cart.filter(item => item.gameId !== gameId);
      updateCartState(newCart);
    } else {
      const newCart = cart.map(item =>
        item.gameId === gameId ? { ...item, quantity } : item
      );
      updateCartState(newCart);
    }
  };

  const removeFromCart = (gameId) => {
    const newCart = cart.filter(item => item.gameId !== gameId);
    updateCartState(newCart);
  };

  const clearCart = () => {
    updateCartState([]);
  };

  // Wishlist Action
  const toggleWishlist = async (gameId) => {
    let newWish;
    if (currentUser?.email) {
      try {
        const res = await fetch(`/api/wishlist/${encodeURIComponent(currentUser.email)}/toggle`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ gameId })
        });
        const data = await res.json();
        if (data.success && data.wishlist) {
          setWishlist(data.wishlist);
        }
      } catch (e) {
        console.error("Failed to toggle wishlist on server:", e);
      }
    } else {
      if (wishlist.includes(gameId)) {
        newWish = wishlist.filter(id => id !== gameId);
      } else {
        newWish = [...wishlist, gameId];
      }
      setWishlist(newWish);
      localStorage.setItem('jamkey_anon_wishlist', JSON.stringify(newWish));
    }
  };

  // Authentication API call
  const loginUser = async (email, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.success && data.user) {
        setCurrentUser(data.user);
        localStorage.setItem('jamkey_user', JSON.stringify(data.user));
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  const logoutUser = () => {
    setCurrentUser(null);
    localStorage.removeItem('jamkey_user');
    setCart([]);
    setWishlist([]);
    setAppliedPromo('');
    setDiscountPercent(0);
    setCurrentView('home');
  };

  const applyPromoCode = (code) => {
    if (code.trim().toUpperCase() === 'GAMER20') {
      setAppliedPromo('GAMER20');
      setDiscountPercent(20);
      return { success: true, message: 'Code applied! 20% Discount granted.' };
    }
    return { success: false, message: 'Invalid promo code. Try GAMER20!' };
  };

  const setViewParams = (view, id = null) => {
    setCurrentView(view);
    if (id !== null) {
      setSelectedGameId(id);
    }
    // Scroll smoothly to top on view changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      currentView,
      selectedGameId,
      globalSearch,
      setGlobalSearch,
      cart,
      wishlist,
      appliedPromo,
      discountPercent,
      games,
      loadingGames,
      fetchGames,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      loginUser,
      logoutUser,
      applyPromoCode,
      setViewParams,
      setCurrentUser,
      toasts,
      addToast,
      removeToast
    }}>
      {children}
    </AppContext.Provider>
  );
};
