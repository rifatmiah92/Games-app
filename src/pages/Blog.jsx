import React, { useState, useEffect } from 'react';
import { Search, BookOpen, Clock, User, Calendar, ArrowRight } from 'lucide-react';

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
    fetch('/api/blogs')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setBlogs(data.blogs);
        }
      })
      .catch(err => console.error("Error loading blog roll:", err))
      .finally(() => setLoading(false));
  }, []);

  const filteredBlogs = blogs.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="blog-page" className="space-y-8 animate-in fade-in-50 duration-300">
      
      {/* Blog Detail modal overlay */}
      {selectedBlog && (
        <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 z-55 animate-in fade-in-50 duration-250">
          <div className="bg-white rounded-[32px] max-w-2xl w-full p-8 space-y-6 shadow-2xl relative overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setSelectedBlog(null)}
              className="absolute top-6 right-6 p-2 bg-slate-50 hover:bg-slate-100 rounded-full text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
            >
              ✕
            </button>

            <span className="inline-block text-[10px] uppercase font-extrabold px-2.5 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full">
              {selectedBlog.category}
            </span>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight leading-tight">{selectedBlog.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400">
                <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {selectedBlog.author}</span>
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {new Date(selectedBlog.date).toLocaleDateString()}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {selectedBlog.readTime}</span>
              </div>
            </div>

            {/* Beautiful corporate cover image representation in 2:1.5 aspect-ratio */}
            <div className="w-full max-w-xl mx-auto aspect-[2/1.5] bg-gradient-to-tr from-violet-600 via-indigo-600 to-purple-600 rounded-2xl flex flex-col items-center justify-center text-white/50 font-bold text-xs select-none uppercase tracking-widest relative overflow-hidden">
              {selectedBlog.image && (
                <img
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="absolute inset-0 w-full h-full object-cover z-0"
                />
              )}
              <span className="relative z-10 font-bold text-white tracking-widest uppercase bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-md">Jamkey News Edition</span>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed font-medium whitespace-pre-line">
              {selectedBlog.content}
            </p>

            <button
              onClick={() => setSelectedBlog(null)}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs py-3.5 rounded-2xl transition-all cursor-pointer"
            >
              Close Article
            </button>
          </div>
        </div>
      )}

      {/* Title Segment */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-4 border-b border-slate-100">
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Jamkey Chronicle News</h1>
          <p className="text-xs text-slate-400">Expert tactics, update summaries, and community lore releases</p>
        </div>

        {/* Local Search tool */}
        <div className="relative min-w-[280px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search news post..."
            className="w-full bg-slate-50 text-xs pl-10 pr-4 py-3.5 rounded-full border border-slate-150 outline-hidden font-semibold text-slate-700"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse text-slate-200">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-64 bg-slate-200 rounded-[28px]"></div>
          ))}
        </div>
      ) : filteredBlogs.length === 0 ? (
        <div className="py-16 text-center text-slate-400 space-y-2">
          <BookOpen className="w-12 h-12 text-slate-200 mx-auto" />
          <p className="font-semibold text-xs">No articles matched your news keyword query.</p>
        </div>
      ) : (
        /* Blog roll grid with aspect-square card layouts and vibrant coloring */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((b, idx) => {
            // High-octane spectacular gradients for the square placeholders
            const customGradients = [
              "from-purple-600 via-pink-600 to-rose-500",
              "from-amber-400 via-orange-500 to-red-600",
              "from-emerald-400 via-teal-500 to-cyan-600",
              "from-indigo-600 via-blue-600 to-violet-700",
              "from-fuchsia-600 via-rose-500 to-pink-500"
            ];
            const activeGrad = customGradients[idx % customGradients.length];
            const gameIcons = ["🎮", "🚀", "🔮", "🏆", "🔥"];
            const gameIcon = gameIcons[idx % gameIcons.length];

            return (
              <article
                key={b.id}
                onClick={() => setSelectedBlog(b)}
                className="group bg-white border border-slate-100 rounded-[32px] overflow-hidden hover:shadow-2xl hover:shadow-indigo-100/50 hover:border-indigo-200 cursor-pointer transition-all duration-300 flex flex-col h-auto transform hover:-translate-y-1.5"
              >
                {/* 2:1.5 Aspect Cover Image/Banner Section */}
                <div className="w-full aspect-[2/1.5] relative overflow-hidden select-none shrink-0">
                  <div className={`w-full h-full bg-gradient-to-br ${activeGrad} flex flex-col items-center justify-center p-8 text-white relative transition-all duration-500 group-hover:scale-103`}>
                    
                    {/* Futuristic styling details */}
                    <div className="absolute top-1/3 left-1/3 w-28 h-28 bg-white/20 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="absolute inset-0 bg-black/5 mix-blend-overlay"></div>
                    
                    {/* SVG Blueprint mesh background */}
                    <svg className="absolute inset-0 w-full h-full text-white/10 stroke-current stroke-[0.4]" fill="none" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="38" strokeDasharray="2,3" />
                      <circle cx="50" cy="50" r="20" strokeDasharray="1,2" />
                      <line x1="0" y1="50" x2="100" y2="50" strokeDasharray="2,4" />
                      <line x1="50" y1="0" x2="50" y2="100" strokeDasharray="2,4" />
                    </svg>

                    <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                      {/* Big floating visual category emoji */}
                      <span className="text-7xl drop-shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 block">
                        {gameIcon}
                      </span>
                      <span className="text-[10px] uppercase font-extrabold tracking-widest text-white bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/25 shadow-sm">
                        {b.category}
                      </span>
                    </div>
                  </div>

                  {b.image && (
                    <img
                      src={b.image}
                      alt={b.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      className="absolute inset-0 w-full h-full object-cover z-20 transition-all duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                {/* News Article Metadata & Text Info */}
                <div className="p-6 flex flex-col justify-between flex-grow min-h-[190px]">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-indigo-500 animate-pulse" /> {b.readTime}
                      </span>
                      <span>•</span>
                      <span>{new Date(b.date).toLocaleDateString()}</span>
                    </div>
                    
                    <h3 className="text-base font-black text-slate-800 group-hover:text-indigo-600 line-clamp-2 transition-colors duration-300 pr-1 leading-snug">
                      {b.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-semibold">
                      {b.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 mt-5 flex items-center justify-between text-xs font-black text-indigo-600 group-hover:text-rose-500 transition-colors duration-300">
                    <span className="tracking-widest uppercase">Read Article</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

    </div>
  );
}
