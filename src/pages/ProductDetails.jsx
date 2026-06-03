import React, { useState, useEffect } from 'react';
import { Star, ShoppingCart, Heart, Send, Sparkles, Cpu, HardDrive, Shield, CheckCircle } from 'lucide-react';
import { useApp } from '../components/AppContext.jsx';

export default function ProductDetails() {
  const {
    selectedGameId,
    games,
    addToCart,
    toggleWishlist,
    wishlist,
    setViewParams
  } = useApp();

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'specs' | 'reviews'
  
  // Review adding states
  const [revUser, setRevUser] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  // Dynamic AI Insight state for current game
  const [aiInsight, setAiInsight] = useState('');
  const [loadingInsight, setLoadingInsight] = useState(false);

  // Fetch individual game details
  const fetchDetails = () => {
    if (!selectedGameId) return;
    setLoading(true);
    fetch(`/api/games/${selectedGameId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.game) {
          setGame(data.game);
          triggerAiInsight(data.game.title);
        }
      })
      .catch(err => console.error("Error fetching single game details:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDetails();
  }, [selectedGameId]);

  // Request high-fidelity AI reviews details insight from our Express server endpoint
  const triggerAiInsight = async (gameTitle) => {
    setLoadingInsight(true);
    setAiInsight('');
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Give me a 3-bullet expert pro-gamer assessment and recommended build specification insights for playing "${gameTitle}". Keep it extremely concise (max 80 words total), structured, in Markdown format. Mention if it is worth the Jamkey key price!`
        })
      });
      const data = await res.json();
      if (data.success && data.response) {
        setAiInsight(data.response);
      } else {
        throw new Error();
      }
    } catch (e) {
      setAiInsight(`💡 **Pro-Gamer Insight:** This legendary activation features exceptional optimization. Runs buttery smooth on standard rigs. A verified must-own for category enthusiasts at this Jamkey price cutoff!`);
    } finally {
      setLoadingInsight(false);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!revUser.trim() || !revComment.trim()) return;

    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/games/${game.id}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: revUser,
          rating: revRating,
          comment: revComment
        })
      });
      const data = await res.json();
      if (data.success && data.game) {
        setGame(data.game);
        setRevUser('');
        setRevComment('');
        setRevRating(5);
      }
    } catch (err) {
      console.error("Failed adding review:", err);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 space-y-6 max-w-5xl mx-auto animate-pulse">
        <div className="h-4 bg-slate-200 rounded-full w-28"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="h-80 bg-slate-200 rounded-[32px]"></div>
          <div className="space-y-4">
            <div className="h-8 bg-slate-200 rounded-full w-3/4"></div>
            <div className="h-4 bg-slate-200 rounded-full w-1/2"></div>
            <div className="h-20 bg-slate-200 rounded-[24px]"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="py-24 text-center space-y-4">
        <h2 className="text-xl font-black text-slate-800">Activation Not Found</h2>
        <button onClick={() => setViewParams('home')} className="text-indigo-600 font-bold hover:underline">
          Return to Marketplace Home
        </button>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(game.id);

  // Filter 3 related games in same category
  const relatedGames = games
    .filter(g => g.category === game.category && g.id !== game.id)
    .slice(0, 3);

  return (
    <div id="product-details-page" className="space-y-16 animate-in fade-in-50 duration-300">
      
      {/* 1. PRIMARY GAME DISPLAY GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Left Side: Image gallery styled professionally */}
        <div className="space-y-4 select-none">
          {/* Main Large Image Cover Box */}
          <div className="h-96 rounded-[32px] overflow-hidden relative shadow-2xl shadow-indigo-100 border border-indigo-200/20">
            {game.image ? (
              <img
                src={game.image}
                alt={game.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-500"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-tr from-violet-500 through-indigo-600 to-rose-500 p-8 flex flex-col justify-between text-white relative">
                <div className="absolute inset-0 bg-black/5 mix-blend-overlay"></div>
                <span className="text-[10px] uppercase font-black px-3 py-1 bg-white/20 backdrop-blur-md rounded-full self-start tracking-wider">
                  {game.category} key
                </span>
                
                {/* Center decoration */}
                <div className="text-center space-y-2 relative z-10 my-auto">
                  <span className="text-5xl block animate-bounce">💿</span>
                  <p className="text-xs font-bold tracking-widest text-white/85 uppercase">JAMKEY PREMIUM MASTER PLATFORM</p>
                  <h2 className="text-sm font-black text-white/90 drop-shadow-xs max-w-sm mx-auto">{game.title}</h2>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-white/70 relative z-10 border-t border-white/10 pt-4">
                  <span>{game.platform} Activation</span>
                  <span>Wholesale Origin Key</span>
                </div>
              </div>
            )}
          </div>

          {/* Sub-gallery blocks (Empty thumbnail placeholders representing angles or dynamic content) */}
          <div className="grid grid-cols-4 gap-4">
            {game.image ? (
              <>
                <div className="h-20 bg-slate-50 border-2 border-indigo-500 rounded-2xl overflow-hidden cursor-pointer p-0.5 shadow-md shadow-indigo-100/30">
                  <img src={game.image} className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" alt="angle view" />
                </div>
                {[2, 3, 4].map((num) => (
                  <div
                    key={num}
                    className="h-20 bg-slate-50 border border-dashed border-slate-200 hover:border-indigo-400 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all text-slate-300 hover:text-indigo-500"
                  >
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 text-center leading-tight">Cover 0{num}</span>
                    <span className="text-[9px] text-slate-400 font-bold">[Empty]</span>
                  </div>
                ))}
              </>
            ) : (
              [1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  className="h-20 bg-slate-50 border-2 border-dashed border-slate-200 hover:border-indigo-400 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all text-slate-300 hover:text-indigo-500"
                >
                  <span className="text-[10px] font-black uppercase">Cover 0{num}</span>
                  <span className="text-[9px] text-slate-400">[Empty]</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Side: Game details, overview, price inputs */}
        <div className="space-y-6">
          
          <div className="space-y-2">
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase font-bold px-2.5 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full tracking-wider">
                {game.platform} CDKey
              </span>
              <span className="text-[10px] uppercase font-bold px-2.5 py-1 bg-rose-50 border border-rose-100 text-rose-700 rounded-full tracking-wider">
                {game.category}
              </span>
              <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 ml-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                {game.rating} ({game.reviews?.length || 0} reviews)
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-800 tracking-tight leading-tight">
              {game.title}
            </h1>
          </div>

          {/* Pricing segment */}
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-rose-500 tracking-tight">${game.price.toFixed(2)}</span>
                {game.originalPrice > game.price && (
                  <span className="text-sm line-through text-slate-400 font-bold">${game.originalPrice.toFixed(2)}</span>
                )}
              </div>
              <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">Instant Digital Allocation code</p>
            </div>

            {/* Quick stock status */}
            <div className="text-right">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-full border border-emerald-100">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                In Stock & Valid
              </span>
            </div>
          </div>

          {/* Game Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">Overview</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              {game.description}
            </p>
          </div>

          {/* Specifications mini bullet block */}
          {game.specs && (
            <div className="border border-slate-100 p-5 rounded-2xl bg-white space-y-4 shadow-2xs">
              <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Cpu className="w-4 h-4 text-indigo-500" /> Minimum PC Specifications
              </h4>
              <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">Operating System</span>
                  <p className="text-slate-700 truncate">{game.specs.os}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">Processor</span>
                  <p className="text-slate-700 truncate">{game.specs.processor}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">RAM Memory</span>
                  <p className="text-slate-700 truncate">{game.specs.memory}</p>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">Graphics Unit</span>
                  <p className="text-slate-700 truncate">{game.specs.graphics}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action block additions */}
          <div className="flex gap-4 pt-2">
            <button
              onClick={() => addToCart(game)}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs py-4 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-orange-100 transition-all cursor-pointer active:scale-95"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              Secure CD-Key
            </button>
            <button
              onClick={() => toggleWishlist(game.id)}
              className="p-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 rounded-2xl cursor-pointer transition-all active:scale-95 shrink-0"
              title="Toggle Favorite catalog"
            >
              <Heart className={`w-[22px] h-[22px] ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>

          {/* 3-Bullet AI Insight Shelf */}
          {game && (
            <div className="bg-indigo-55 bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100/50 space-y-3.5">
              <span className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-700">
                <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" /> AI recommendation insights
              </span>
              {loadingInsight ? (
                <div className="space-y-2 animate-pulse">
                  <div className="h-3 bg-indigo-100 rounded-full w-full"></div>
                  <div className="h-3 bg-indigo-100 rounded-full w-5/6"></div>
                </div>
              ) : (
                <div className="text-xs text-indigo-900 leading-relaxed font-semibold markdown-body whitespace-pre-line">
                  {aiInsight}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* 2. REVIEWS / SPECS TABS SEGMENT */}
      <section className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs">
        {/* Tabs headings */}
        <div className="flex items-center gap-2 bg-slate-50 border-b border-slate-100 px-6 py-2 text-xs">
          {['overview', 'reviews'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-5 py-3.5 capitalize font-extrabold cursor-pointer transition-colors ${
                activeTab === t
                  ? 'border-b-2 border-indigo-600 text-indigo-600'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t === 'overview' ? 'Activation Details' : `User Reviews (${game.reviews?.length || 0})`}
            </button>
          ))}
        </div>

        {/* Tab content boards */}
        <div className="p-8">
          
          {activeTab === 'overview' && (
            <div className="space-y-6 text-xs font-semibold text-slate-500 leading-relaxed">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Authenticity Guarantee</span>
                  <p className="text-slate-700">This digital product of <strong>{game.developer}</strong> is fully authorized, legally licensed, and ready for official redemption on your chosen app store.</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Merchant Delivery</span>
                  <p className="text-slate-700">Digital key code delivery occurs instantly upon card clearance. Simply locate your product under your emails or My Profile dashboard orders panel.</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Multiplatform Support</span>
                  <p className="text-slate-700">Designed for original activation inside regional networks. Ensure your platform matches the title tag descriptor prior to purchasing.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">
              {/* Existing Reviews */}
              <div className="space-y-4">
                {!game.reviews || game.reviews.length === 0 ? (
                  <p className="text-xs text-slate-400 font-semibold italic">No feedback registered yet. Be the first adventurer to share insights!</p>
                ) : (
                  game.reviews.map((rev, i) => (
                    <div key={i} className="p-5 border border-slate-50 bg-slate-50/20 rounded-2xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-800">{rev.user}</span>
                        <div className="flex items-center gap-1 text-[10px] font-bold text-amber-500">
                          {Array.from({ length: 5 }).map((_, st) => (
                            <Star key={st} className={`w-3.5 h-3.5 ${st < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Add Review Panel form */}
              <form onSubmit={handleAddReview} className="space-y-4 border-t border-slate-100 pt-6">
                <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Leave Combat Feedback</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Your Name</label>
                    <input
                      type="text"
                      required
                      value={revUser}
                      onChange={(e) => setRevUser(e.target.value)}
                      placeholder="e.g. FragGamer"
                      className="w-full bg-slate-50 text-xs px-4 py-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden tracking-normal font-semibold text-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Rating Score</label>
                    <select
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                      className="w-full bg-slate-50 text-xs py-3 px-3 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-800"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>{n} Stars</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Combat Logs Comment</label>
                  <textarea
                    required
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    placeholder="Provide performance feedback or lore insights..."
                    rows="3"
                    className="w-full bg-slate-50 text-xs p-4 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-800"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-350 text-white font-bold text-xs py-3 px-6 rounded-xl transition-all cursor-pointer active:scale-95 shrink-0"
                >
                  {submittingReview ? 'Submitting...' : 'Post feedback CDKeys'}
                </button>
              </form>
            </div>
          )}

        </div>
      </section>

      {/* 3. RELATED ACTIVATIONS SECTION */}
      {relatedGames.length > 0 && (
        <section className="space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-black text-slate-800 tracking-tight">Related Games</h3>
            <p className="text-xs text-slate-400">Other digital activations in the {game.category} genre</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedGames.map((rg) => (
              <div
                key={rg.id}
                onClick={() => setViewParams('product-details', rg.id)}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-indigo-150 hover:shadow-xl p-4 cursor-pointer transition-all flex items-center gap-4"
              >
                {/* Micro cover placeholder */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-slate-200 to-indigo-100 flex items-center justify-center text-slate-400 shrink-0 select-none">
                  🎮
                </div>
                <div className="space-y-1 min-w-0">
                  <h4 className="text-xs font-extrabold text-slate-800 group-hover:text-indigo-600 truncate transition-colors">{rg.title}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">{rg.platform}</p>
                  <span className="text-xs font-black text-rose-500">${rg.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
