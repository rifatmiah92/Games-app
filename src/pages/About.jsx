import React from 'react';
import { motion } from 'motion/react';
import { 
  Gamepad, 
  Award, 
  ShieldAlert, 
  Heart, 
  Calendar, 
  ShieldCheck, 
  CheckCircle2, 
  Users, 
  Mail, 
  Phone, 
  MapPin, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  Cpu,
  Bookmark,
  Gem,
  Zap,
  Target,
  FileCheck
} from 'lucide-react';

export default function About() {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.div 
      id="about-page" 
      className="space-y-24 py-6 animate-in fade-in duration-500 overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      
      {/* 1. HERO BRAND ANNOUNCEMENT (Super Energetic Floating Rainbow Design) */}
      <motion.section 
        variants={itemVariants} 
        className="text-center max-w-4xl mx-auto space-y-6 relative px-4"
      >
        {/* Colorful glowing ambient orbs behind header */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[150px] bg-gradient-to-r from-pink-500/10 via-purple-500/15 via-cyan-500/10 to-yellow-500/10 rounded-full blur-[80px] pointer-events-none -z-10"></div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest text-indigo-900 bg-gradient-to-r from-pink-100 via-purple-100 via-cyan-100 to-amber-100 border border-purple-200 px-4.5 py-2 rounded-full shadow-md animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" /> Custom Jamkey Identity Matrix
        </span>
        
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight uppercase font-sans">
          <span className="block text-slate-900">Pioneering Secure</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-600 via-cyan-500 via-orange-500 to-rose-500 animate-gradient bg-[length:200%_auto]">
            License Key Activations
          </span>
        </h1>
        
        <p className="text-sm sm:text-base text-slate-700 font-bold leading-relaxed max-w-3xl mx-auto">
          We believe high-quality gaming should residue on every rig. Jamkey acts as a secure, authorized bridge connecting elite publishers and global gaming communities with zero premium friction. Our custom encrypted software layers guarantee instantaneous token handshakes.
        </p>

        {/* Dynamic visual metric bar */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <div className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-black text-xs px-4 py-2 rounded-xl shadow-lg shadow-pink-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
            100% Secure Checkout
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs px-4 py-2 rounded-xl shadow-lg shadow-purple-600/20">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
            Direct Wholesaler License
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-black text-xs px-4 py-2 rounded-xl shadow-lg shadow-indigo-600/20">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
            10-Sec Token Delivery
          </div>
        </div>
      </motion.section>

      {/* 2. STATS & ARCHITECTURAL BENEFITS (BENTO-STYLE GRID WITH INTENSE NEON GRADIENTS) */}
      <motion.section 
        variants={itemVariants} 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4"
      >
        {[
          { 
            icon: <Cpu className="w-7 h-7 text-white" />, 
            col: "bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-900 text-white border-indigo-400/40 shadow-xl shadow-indigo-500/10", 
            badge: "Instant Delivery", 
            badgeStyle: "text-indigo-200 bg-white/10 border border-white/10",
            title: "10-Sec Auto Hashing", 
            desc: "Zero delays. Key-activation hashes are securely bound and distributed instantly to your custom dashboard." 
          },
          { 
            icon: <ShieldCheck className="w-7 h-7 text-white" />, 
            col: "bg-gradient-to-br from-pink-600 via-rose-500 to-purple-800 text-white border-pink-400/40 shadow-xl shadow-pink-500/10", 
            badge: "100% Legitimate", 
            badgeStyle: "text-pink-200 bg-white/10 border border-white/10",
            title: "Direct Distributor Bond", 
            desc: "We buy directly from official developer databases, thoroughly validating each token before deployment." 
          },
          { 
            icon: <TrendingUp className="w-7 h-7 text-white" />, 
            col: "bg-gradient-to-br from-emerald-600 via-teal-500 to-indigo-950 text-white border-emerald-400/40 shadow-xl shadow-emerald-500/10", 
            badge: "Cost Efficiency", 
            badgeStyle: "text-emerald-250 bg-white/10 border border-white/10",
            title: "Wholesale Values Passed", 
            desc: "Bulk volume contracts bypass traditional retail handlers to pass maximum monetary savings to you." 
          },
          { 
            icon: <Heart className="w-7 h-7 text-white" />, 
            col: "bg-gradient-to-br from-orange-600 via-amber-500 to-red-800 text-white border-orange-400/40 shadow-xl shadow-orange-500/10", 
            badge: "Accountability First", 
            badgeStyle: "text-orange-200 bg-white/10 border border-white/10",
            title: "99.8% Perfect Clearance", 
            desc: "Dedicated internal support tickets are managed seamlessly under lead executive Rifat's direct command." 
          }
        ].map((item, id) => (
          <motion.div 
            key={id} 
            whileHover={{ y: -8, scale: 1.02 }}
            className={`border-2 p-7 rounded-[32px] flex flex-col justify-between hover:shadow-2xl transition-all duration-300 relative overflow-hidden group ${item.col}`}
          >
            {/* Glossy shine overlay */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <div id={`stats-icon-${id}`} className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-inner">
                  {item.icon}
                </div>
                <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${item.badgeStyle}`}>
                  {item.badge}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-black uppercase tracking-tight font-sans text-white border-b border-white/10 pb-2">{item.title}</h3>
                <p className="text-xs text-white/95 font-medium leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* 3. BRAND CORE VALUES (NEW INTERACTIVE GRID WITH VIBRANT NEON BARS) */}
      <motion.section variants={itemVariants} className="space-y-10 px-4">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full inline-block">
            🛡️ Deep Loyalty Standards
          </span>
          <h2 className="text-3xl font-black text-slate-900 uppercase">Core Values We Command By</h2>
          <p className="text-xs text-slate-500 font-semibold max-w-xl mx-auto">Our actions are strictly governed by transparent customer guarantees and instant clearance keys.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Core Value 1: Cyan Emerald Cyber Glass */}
          <div className="bg-gradient-to-br from-cyan-50 via-teal-50 to-white border-2 border-cyan-200 rounded-[32px] p-8 shadow-md relative overflow-hidden group hover:border-cyan-400 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl"></div>
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-400 to-teal-500"></div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-gradient-to-tr from-cyan-500 to-teal-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-300">
                <Zap className="w-5.5 h-5.5 animate-bounce" />
              </div>
              <h3 className="text-lg font-black text-slate-800 uppercase">Extreme Velocity</h3>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                We design lightweight hash checking algorithms. Our customized API connects directly with steam, epic, and origin networks to process license codes instantly.
              </p>
            </div>
          </div>

          {/* Core Value 2: Royal Gold Amber Cyber Glass */}
          <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-white border-2 border-amber-200 rounded-[32px] p-8 shadow-md relative overflow-hidden group hover:border-amber-400 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl"></div>
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 to-orange-500"></div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-gradient-to-tr from-amber-500 to-orange-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-amber-300">
                <Gem className="w-5.5 h-5.5 animate-pulse" />
              </div>
              <h3 className="text-lg font-black text-slate-800 uppercase">Premium Authenticity</h3>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                We enforce a zero gray market policy. Every code handed over is generated and verified directly from the publisher with robust cryptographic tokens.
              </p>
            </div>
          </div>

          {/* Core Value 3: Magical Pink Violet Cyber Glass */}
          <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-white border-2 border-pink-200 rounded-[32px] p-8 shadow-md relative overflow-hidden group hover:border-pink-400 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-400/10 rounded-full blur-2xl"></div>
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-400 to-purple-500"></div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-gradient-to-tr from-pink-500 to-purple-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-pink-300">
                <Target className="w-5.5 h-5.5" />
              </div>
              <h3 className="text-lg font-black text-slate-800 uppercase">Relentless Accuracy</h3>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                99.8% database clearance status. Every single game is linked with precise setup instructions, and we resolve any token activation anomalies within 120 minutes.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 4. EVOLUTIONARY ROADMAP (SUPER CHRONOLOGICAL TIMELINE WITH HIGH-CONTRAST NEON GRADIENTS) */}
      <motion.section 
        variants={itemVariants} 
        className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 border-2 border-purple-400/40 rounded-[36px] p-8 md:p-14 space-y-12 mx-4 relative overflow-hidden text-white"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="space-y-2 text-center max-w-xl mx-auto relative z-10 animate-in fade-in">
          <span className="text-[10px] font-black uppercase text-violet-300 bg-purple-500/20 border border-purple-400/40 py-1.5 px-4.5 rounded-full inline-block">
            📈 The Journey Log
          </span>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-pink-200 tracking-tight uppercase">Our Evolutionary Benchmark</h2>
          <p className="text-xs text-slate-350 font-semibold">How customized neural recommendations and direct activations reformed local licensing.</p>
        </div>
 
        <div className="relative border-l-2 border-purple-500/30 ml-4 md:ml-32 space-y-10 max-w-2xl md:mx-auto relative z-10">
          {[
            { 
              year: "2024", 
              style: "bg-white/5 hover:bg-white/10 border-white/10 hover:border-violet-500/50 shadow-violet-500/5",
              dot: "bg-gradient-to-r from-violet-500 to-indigo-500",
              title: "Establishment & Validation Sandbox", 
              desc: "Jamkey founders establish local digital swapping environments, testing custom databases designed to secure immediate key payouts." 
            },
            { 
              year: "25k / 2025", 
              style: "bg-white/5 hover:bg-white/10 border-white/10 hover:border-pink-500/50 shadow-pink-500/5",
              dot: "bg-gradient-to-r from-pink-500 to-purple-500",
              title: "Direct Publisher Integration", 
              desc: "By designing clean wholesale clearance modules, Jamkey bypasses retail handlers to contract directly with premier platform managers." 
            },
            { 
              year: "2026 (Present)", 
              style: "bg-gradient-to-r from-indigo-900/40 to-pink-950/40 border-indigo-400/30 hover:border-cyan-500/50 shadow-cyan-500/5",
              dot: "bg-gradient-to-r from-cyan-500 to-orange-500 animate-pulse",
              title: "AI Jamkey Suite Launch", 
              desc: "Integration of instant secure AES-256 encrypted checkout networks alongside our customized smart Gemini chat companion." 
            }
          ].map((item, id) => (
            <div key={id} className="relative pl-8 group">
              {/* Pulsing indicator node */}
              <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 border-slate-900 shadow-md group-hover:scale-130 transition-all ${item.dot}`}></div>
              
              <div className={`space-y-2 p-6 rounded-2xl border transition-all duration-300 ${item.style}`}>
                <span className="inline-block text-[10px] font-black font-mono text-white bg-white/10 border border-white/20 px-3 py-1 rounded-lg shadow-sm">
                  {item.year}
                </span>
                <h3 className="text-sm font-black uppercase text-white tracking-wide">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-semibold">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 5. MEET THE TEAM & EXECUTIVE SQUAD (STUNNING RICH INDIVIDUAL GRADIENTS OR OUTLINES) */}
      <motion.section variants={itemVariants} className="space-y-12 px-4">
        <div className="space-y-2 text-center">
          <span className="text-[10px] font-black uppercase tracking-widest text-pink-600 bg-pink-50 border border-pink-100 px-3' py-1.5 rounded-full inline-block">
            👑 Elite Leadership Squad
          </span>
          <h2 className="text-3xl font-black text-slate-900 uppercase">Meet the Captains</h2>
          <p className="text-xs text-slate-500 max-w-xl mx-auto font-semibold">
            Dedicated software engineers, design creators, and licensing specialists heading the future of digital license deployment.
          </p>
        </div>

        {/* Dynamic high contrast grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Card: Founder / Rifat Miah (GOLDEN-ROYAL MATRIX GRADIENT) */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="col-span-1 lg:col-span-3 bg-gradient-to-br from-indigo-950 via-purple-950 via-slate-950 to-amber-950 text-white rounded-[32px] p-8 md:p-10 border-2 border-amber-500/45 shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-8 items-center justify-between"
          >
            {/* Visual background ambient details */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none select-none"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none select-none"></div>

            <div className="flex flex-col md:flex-row items-center gap-6 relative z-10 text-center md:text-left">
              {/* Founder Avatar with real image loader & initials fallback */}
              <div className="w-24 h-24 rounded-[24px] bg-gradient-to-tr from-amber-400 to-indigo-500 p-0.5 shadow-xl shrink-0 overflow-hidden relative">
                <div className="w-full h-full bg-slate-900 rounded-[22px] flex items-center justify-center font-black tracking-tight text-xl text-indigo-200 overflow-hidden relative">
                  <span className="absolute z-0">RM</span>
                  <img
                    src="/images/rifat_miah.jpg"
                    alt="Rifat Miah"
                    referrerPolicy="no-referrer"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    className="w-full h-full object-cover relative z-10"
                  />
                </div>
              </div>
 
              <div className="space-y-4">
                <div className="flex items-center flex-wrap justify-center md:justify-start gap-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white">Rifat Miah</h3>
                  <span className="text-[10px] font-black tracking-widest uppercase bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 border border-amber-300/35 px-3 py-1.5 rounded-full shadow-lg">
                    Founder & CEO
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed max-w-lg font-semibold">
                  Heading strategic directions, database architecture definitions, and strict clearance security protocols at Jamkey support systems. Championing secure authenticated networks to distribute license keys globally.
                </p>

                {/* Micro-Contact Grid */}
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-bold text-slate-200">
                  <a href="mailto:hrrifat92@gmail.com" className="flex items-center gap-2 hover:text-amber-300 transition-colors cursor-pointer">
                    <Mail className="w-4 h-4 text-pink-400" />
                    <span>hrrifat92@gmail.com</span>
                  </a>
                  <a href="tel:+8801314078510" className="flex items-center gap-2 hover:text-amber-300 transition-colors cursor-pointer">
                    <Phone className="w-4 h-4 text-cyan-400" />
                    <span>+880 1314078510</span>
                  </a>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span>Narayanganj, Bangladesh</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Pitch Badge with direct support link */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl relative z-10 text-center md:text-right max-w-xs shrink-0 self-stretch flex flex-col justify-center space-y-4">
              <span className="text-[10px] font-black uppercase text-amber-300 tracking-widest block">Direct Accountability</span>
              <p className="text-xs text-slate-300 font-semibold leading-relaxed">
                Contact our leadership directly for wholesale acquisitions, bulk activations, or customized business queries.
              </p>
              <div className="text-[10px] font-mono text-emerald-400 font-bold flex items-center justify-center md:justify-end gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Active Support Admin
              </div>
            </div>
          </motion.div>

          {/* Secondary squad: Sarah Vance (COSMIC PINK-MAGENTA GRADIENT CARD) */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="bg-gradient-to-br from-pink-500/10 via-purple-550/10 to-indigo-500/5 hover:from-pink-500/20 border-2 border-pink-400 p-7 rounded-[32px] hover:shadow-xl hover:shadow-pink-400/10 transition-all flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-500 text-white flex items-center justify-center shadow-md shadow-pink-500/20 overflow-hidden relative border border-white/10">
                <span className="absolute z-0 text-white font-black text-base">SV</span>
                <img
                  src="/images/sarah_vance.jpg"
                  alt="Sarah Vance"
                  referrerPolicy="no-referrer"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="w-full h-full object-cover relative z-10"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-slate-900 uppercase">Sarah Vance</h4>
                  <span className="text-[8px] uppercase font-black tracking-widest text-pink-700 bg-pink-100 border border-pink-200 px-2.5 py-1 rounded-full">
                    Product
                  </span>
                </div>
                <p className="text-[10px] text-pink-600 font-black uppercase tracking-wide">Chief Creative Officer</p>
                <p className="text-xs text-slate-650 leading-relaxed font-semibold pt-2">
                  Crafting interactive user journeys, design patterns, and responsive viewport structures to provide gamers with beautiful real-time feedback loops.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Secondary squad: Aaron Cross (COSMIC ELECTRIC CYAN-BLUE GRADIENT CARD) */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="bg-gradient-to-br from-cyan-500/10 via-blue-550/10 to-indigo-500/5 hover:from-cyan-500/20 border-2 border-cyan-400 p-7 rounded-[32px] hover:shadow-xl hover:shadow-cyan-400/10 transition-all flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-500 text-white flex items-center justify-center shadow-md shadow-cyan-500/20 overflow-hidden relative border border-white/10">
                <span className="absolute z-0 text-white font-black text-base">AC</span>
                <img
                  src="/images/aaron_cross.jpg"
                  alt="Aaron Cross"
                  referrerPolicy="no-referrer"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="w-full h-full object-cover relative z-10"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-slate-900 uppercase">Aaron Cross</h4>
                  <span className="text-[8px] uppercase font-black tracking-widest text-cyan-700 bg-cyan-100 border border-cyan-200 px-2.5 py-1 rounded-full">
                    Security
                  </span>
                </div>
                <p className="text-[10px] text-cyan-600 font-black uppercase tracking-wide">Head of Global Clearance</p>
                <p className="text-xs text-slate-650 leading-relaxed font-semibold pt-2">
                  Directing license encryption policies, publisher data connections, and managing cryptographic validation logs across our worldwide server frameworks.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Secondary squad: Gemini (COSMIC GOLD-EMERALD NEURAL GRADIENT CARD) */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="bg-gradient-to-br from-emerald-500/10 via-teal-550/10 to-emerald-500/5 hover:from-emerald-500/20 border-2 border-emerald-400 p-7 rounded-[32px] hover:shadow-xl hover:shadow-emerald-400/10 transition-all flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-400 to-teal-500 text-white flex items-center justify-center font-black tracking-tight text-lg shadow-md shadow-emerald-500/20 border border-white/10">
                AI
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-black text-slate-900 uppercase font-sans">Gemini AI Model</h4>
                  <span className="text-[8px] uppercase font-black tracking-widest text-emerald-700 bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-full">
                    Engine
                  </span>
                </div>
                <p className="text-[10px] text-emerald-600 font-black uppercase tracking-wide">Interactive Guide Advisor</p>
                <p className="text-xs text-slate-650 leading-relaxed font-semibold pt-2">
                  Driving secure custom pro assessments, suggested build configurations, and answering license activation queries dynamically via Google generative tools.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.section>

      {/* 6. BRAND PROMISE TRUST BADGE (Deeply Enriched Radiant Gold and Glowing Amber Border) */}
      <motion.section 
        variants={itemVariants} 
        className="text-center p-8 bg-gradient-to-r from-amber-500/20 via-orange-500/10 via-pink-500/10 to-rose-500/15 border-2 border-emerald-400 rounded-[36px] max-w-4xl mx-auto space-y-4 shadow-xl shadow-orange-100/10 relative px-6"
      >
        <span className="absolute top-0 right-10 -translate-y-1/2 text-2xl">🎖️</span>
        <div className="flex justify-center">
          <div className="p-3.5 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-full border border-amber-300 shadow-md text-white animate-pulse">
            <ShieldCheck className="w-6.5 h-6.5" />
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">
            Our Pure Brand Legitimacy Oath
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-3xl mx-auto font-bold">
            We pledge to never sell used, gray-market, or custom-simulated activation keys. If any activation code fails our 10-second automated checks, our developer relations team and lead founder Rifat Miah guarantees immediate license remediation or 100% money-back payload instantly.
          </p>
        </div>
      </motion.section>

    </motion.div>
  );
}
