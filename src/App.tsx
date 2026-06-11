import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Code, ExternalLink, Github, MonitorPlay, Terminal, Users, Sparkles, BookOpen, User, Ghost, Smile, Zap, Star, Cat, Heart, Dog, TerminalSquare, Copy, Menu, X } from 'lucide-react';

const creators = [
  { icon: <User size={24} />, color: 'bg-blue-200 text-blue-800 border-blue-300' },
  { icon: <Ghost size={24} />, color: 'bg-emerald-200 text-emerald-800 border-emerald-300' },
  { icon: <Smile size={24} />, color: 'bg-amber-200 text-amber-800 border-amber-300' },
  { icon: <Zap size={24} />, color: 'bg-rose-200 text-rose-800 border-rose-300' },
  { icon: <Star size={24} />, color: 'bg-purple-200 text-purple-800 border-purple-300' },
  { icon: <Cat size={24} />, color: 'bg-indigo-200 text-indigo-800 border-indigo-300' },
  { icon: <Heart size={24} />, color: 'bg-cyan-200 text-cyan-800 border-cyan-300' },
  { icon: <Dog size={24} />, color: 'bg-fuchsia-200 text-fuchsia-800 border-fuchsia-300' },
];

const MarqueeContent = () => (
  <div className="flex gap-12 px-6 items-center min-w-max">
    {creators.map((c, idx) => (
      <React.Fragment key={idx}>
        <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-sm border border-white/40 ${c.color}`}>
          {c.icon}
        </div>
        <span className="text-sm font-bold opacity-40 uppercase tracking-[0.2em] leading-none">
          Building Open Source
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-blue-300"></span>
      </React.Fragment>
    ))}
  </div>
);

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] text-black font-mono selection:bg-blue-200 relative overflow-hidden">
      {/* Ambient gradients */}
      <div className="fixed top-[-20%] right-[-10%] w-[800px] h-[800px] bg-gradient-to-br from-blue-400/20 to-cyan-300/20 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/10 to-indigo-400/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-white/40 backdrop-blur-xl border-b border-white/60 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center text-xl rounded-xl shadow-[4px_4px_8px_rgba(170,190,210,0.5)]">I</div>
            <div className="flex flex-col">
              <span className="leading-none text-lg">INFERLY</span>
              <span className="text-[10px] opacity-50 uppercase tracking-widest mt-1">[Maker_Studio]</span>
            </div>
          </div>
          <div className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-[0.15em] text-gray-800">
            <a href="#showcase" className="hover:text-blue-600 transition-colors py-2 border-b-2 border-transparent hover:border-blue-600">Showcase</a>
            <a href="#studio" className="hover:text-blue-600 transition-colors py-2 opacity-60 hover:opacity-100">Studio</a>
            <a href="#manuals" className="hover:text-blue-600 transition-colors py-2 opacity-60 hover:opacity-100">Manuals</a>
            <a href="#community" className="hover:text-blue-600 transition-colors py-2 opacity-60 hover:opacity-100">Community</a>
          </div>
          <div className="hidden md:flex items-center">
            <button className="flex items-center gap-2 bg-black text-white px-5 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-colors rounded-xl shadow-[4px_4px_12px_rgba(170,190,210,0.5)]">
              Init Request <ArrowRight size={14} />
            </button>
          </div>
          <button className="md:hidden p-2 text-black bg-white/50 rounded-xl shadow-[inset_2px_2px_4px_rgba(255,255,255,0.8),2px_2px_8px_rgba(170,190,210,0.3)]" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60] md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[80vw] max-w-sm bg-[#f0f9ff]/90 backdrop-blur-2xl z-[70] shadow-[-10px_0_30px_rgba(170,190,210,0.3)] md:hidden flex flex-col border-l border-white/60 p-6"
            >
              <div className="flex justify-end mb-8">
                <button className="p-2 text-black bg-white/50 rounded-xl shadow-[inset_2px_2px_4px_rgba(255,255,255,0.8),2px_2px_8px_rgba(170,190,210,0.3)]" onClick={() => setIsMobileMenuOpen(false)}>
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col gap-6 text-sm font-bold uppercase tracking-[0.15em] text-gray-800">
                <a href="#showcase" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 transition-colors py-2 border-b border-black/5">Showcase</a>
                <a href="#studio" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 transition-colors py-2 border-b border-black/5">Studio</a>
                <a href="#manuals" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 transition-colors py-2 border-b border-black/5">Manuals</a>
                <a href="#community" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-blue-600 transition-colors py-2 border-b border-black/5">Community</a>
              </div>
              <div className="mt-auto pb-8">
                <button className="w-full flex justify-center items-center gap-2 bg-black text-white px-5 py-4 text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-colors rounded-xl shadow-[4px_4px_12px_rgba(170,190,210,0.5)]">
                  Init Request <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative z-10 w-full overflow-hidden flex flex-col items-center justify-center min-h-[85vh]">
        <div className="max-w-5xl mx-auto text-center w-full">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center"
          >
            <motion.div variants={fadeInUp} className="text-xs uppercase tracking-[0.2em] font-bold text-blue-600 mb-8 flex items-center gap-2 bg-blue-100/50 px-4 py-2 rounded-full border border-blue-200/50">
              <Sparkles size={14} />
              <span>Version 0.4.1 Online</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-[12vw] md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8 leading-[0.9] text-black mix-blend-multiply">
              BUILD. <span className="text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.1)] block lg:inline p-2 -ml-2 lg:-ml-0">SHARE.</span> SCALE.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-2xl text-gray-700 max-w-3xl mb-12 leading-relaxed opacity-80 border-t border-black/10 pt-8 mt-4">
              A collaborative working portfolio for developers. From boutique micro-services to global open-source initiatives. We are shaping the usable web.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Modern Marquee of Creators */}
      <div className="relative w-full overflow-hidden flex z-10 bg-white/40 backdrop-blur-xl border-y border-white/50 py-8 shadow-sm">
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
           <MarqueeContent />
           <MarqueeContent />
        </motion.div>
      </div>

      {/* Modern Bento Grid (Showcase & Studio) */}
      <section id="showcase" className="py-24 px-6 relative z-10">
        <div className="max-w-[1400px] mx-auto">
           <div className="flex items-center gap-4 mb-12">
             <div className="w-12 h-px bg-black"></div>
             <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-900">The Platform</span>
           </div>

           <div className="flex flex-col gap-16">
             
             {/* THE PLATFORM BENTO */}
             <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
               
               {/* CLI Tool Card (Col 8) */}
               <motion.div 
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                  className="col-span-1 md:col-span-8 bg-black text-white border border-white/20 rounded-[2rem] p-8 md:p-10 shadow-[12px_12px_36px_rgba(170,190,210,0.4),-12px_-12px_36px_rgba(255,255,255,0.8)] relative overflow-hidden flex flex-col group min-h-[450px]"
               >
                  <div className="absolute top-[-50%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 blur-[100px] rounded-full pointer-events-none"></div>
                  
                  <div className="flex items-center gap-3 mb-8 z-10">
                    <div className="w-8 h-8 rounded-full bg-blue-900/50 flex items-center justify-center border border-blue-500/30 text-blue-400">
                       <TerminalSquare size={16} />
                    </div>
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">INFER_CLI_TOOL</span>
                  </div>

                  <div className="z-10 flex-1 grid md:grid-cols-2 gap-8 items-center mt-4">
                     <div className="flex flex-col justify-center">
                        <h3 className="text-3xl md:text-4xl font-bold leading-tight tracking-tighter mb-6">
                          Showcase natively.<br/>
                          <span className="text-gray-500 font-normal">Straight from your terminal.</span>
                        </h3>
                        <div className="flex gap-4 items-center text-xs font-bold uppercase tracking-widest border border-white/20 p-2 pl-4 rounded-full w-fit bg-white/10 backdrop-blur-md">
                          <span className="text-green-400 font-sans">~</span>
                          <span className="opacity-80 normal-case tracking-normal">curl -sl inferly.in/cli | bash</span>
                          <button className="bg-white text-black w-8 h-8 rounded-full hover:bg-blue-400 transition-colors shadow-sm ml-2 flex items-center justify-center shrink-0">
                             <Copy size={14} />
                          </button>
                        </div>
                     </div>
                     <div className="bg-[#0a0a0a] border border-white/10 rounded-[1.5rem] p-6 md:p-8 shadow-[0_20px_50px_rgb(0,0,0,0.5)] font-mono text-[11px] md:text-sm leading-relaxed text-gray-400 h-full flex flex-col relative overflow-hidden group/term">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-400 opacity-70 group-hover/term:opacity-100 transition-opacity duration-500"></div>
                        <div className="flex gap-2 mb-6 border-b border-white/10 pb-4">
                          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                        </div>
                        <div className="flex-1 flex flex-col justify-center space-y-2 md:space-y-3">
                            <p className="flex items-center gap-3"><span className="text-green-400 font-bold">➜</span><span className="text-blue-400 font-bold">~</span><span className="text-white tracking-wide">inferly publish</span></p>
                            <p className="pt-2 text-gray-500">Authenticating... <span className="text-green-400">[Session Active]</span></p>
                            <p className="pt-1">? Select open-source repository: <span className="text-blue-400 font-bold border-b border-blue-400/30">github.com/maker/core-engine</span></p>
                            <p>? Primary Category: <span className="text-white font-medium">DevTools & Infrastructure</span></p>
                            <p>? Add tags (comma separated): <span className="text-white font-medium">rust, compiler, ast-parser</span></p>
                            <p>? Include README in showcase? <span className="text-blue-400 font-bold">Yes</span></p>
                            
                            <div className="pt-4 space-y-2 text-gray-500 text-[10px] md:text-xs uppercase tracking-wider font-bold">
                                <p className="flex justify-between items-center"><span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>Cloning repository bundle</span><span className="text-green-400">[DONE]</span></p>
                                <p className="flex justify-between items-center"><span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>Generating AST snapshot</span><span className="text-green-400">[DONE]</span></p>
                                <p className="flex justify-between items-center"><span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>Uploading assets to CDN</span><span className="text-white">58%</span></p>
                            </div>
                            
                            <p className="pt-6 text-green-400 font-bold text-sm md:text-base flex items-center gap-2 opacity-90 animate-pulse">
                                ✨ <span className="text-white font-normal text-sm">Successfully published to</span> <span className="underline decoration-green-400/30 underline-offset-4 decoration-2 text-white">inferly.in/showcase!</span>
                            </p>
                        </div>
                     </div>
                  </div>
               </motion.div>

               {/* Studio Column (Col 4) */}
               <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
                  {/* Top Card (70%) */}
                  <motion.div 
                     initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                     className="flex-[7] bg-white/60 backdrop-blur-2xl border border-white/80 rounded-[2rem] p-8 md:p-10 shadow-[8px_8px_24px_rgba(170,190,210,0.4),-8px_-8px_24px_rgba(255,255,255,0.8)] flex flex-col group relative overflow-hidden"
                  >
                     <div className="text-[10px] font-bold text-blue-600 mb-8 uppercase tracking-widest">[01] THE_STUDIO</div>
                     <h3 className="text-3xl font-bold mb-6 tracking-tighter leading-tight">Architecture &amp; Solutions.</h3>
                     <ul className="space-y-6 flex-1 mt-4">
                       <li className="flex flex-col border-b border-black/5 pb-4 group-hover:border-blue-200 transition-colors">
                         <span className="font-bold text-base">Dev Workflow Audit</span>
                         <span className="text-xs opacity-60 mt-1">Optimizing CI/CD &amp; developer happiness.</span>
                       </li>
                       <li className="flex flex-col border-b border-black/5 pb-4 group-hover:border-blue-200 transition-colors">
                         <span className="font-bold text-base">Boutique Tech Solutions</span>
                         <span className="text-xs opacity-60 mt-1">Scalable architecture for modern startups.</span>
                       </li>
                     </ul>
                  </motion.div>

                  {/* Bottom Card (30%) - Book a consult */}
                  <motion.div 
                     initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                     className="flex-[3] bg-black text-white hover:bg-blue-600 transition-colors rounded-[2rem] p-6 shadow-[8px_8px_24px_rgba(170,190,210,0.4),-8px_-8px_24px_rgba(255,255,255,0.8)] flex items-center justify-center cursor-pointer group relative overflow-hidden min-h-[120px]"
                  >
                     <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/20 transition-colors"></div>
                     <span className="text-sm font-bold uppercase tracking-[0.15em] flex items-center gap-3 relative z-10">
                        Book a consult <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                     </span>
                  </motion.div>
               </div>

               {/* Broadcasts (Col 6) */}
               <motion.div 
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                  className="col-span-1 md:col-span-6 bg-red-950 text-white border border-red-500/30 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden flex flex-col justify-between group min-h-[300px]"
               >
                  <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/30 blur-[80px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
                  
                  <div className="z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center"><MonitorPlay size={16} /></div>
                      <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest">DEVELOPER_MANUALS</span>
                    </div>
                    <h2 className="text-3xl font-bold leading-tight tracking-tighter mb-4">Deep Dives &amp; Setup VODs.</h2>
                    <p className="text-sm text-red-200 max-w-sm">From system design teardowns to local workspace environments on YouTube.</p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-red-500/30 pt-6 z-10 w-full">
                     <div className="flex items-center gap-3">
                       <div className="flex items-center gap-2 bg-red-500/20 text-red-100 px-3 py-1 rounded-full text-xs font-bold border border-red-500/50">
                          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                          LIVE
                       </div>
                       <span className="text-xs text-red-300">12.4k Subscribers</span>
                     </div>
                     <a href="#" className="w-10 h-10 border border-red-400/30 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors">
                       <ArrowRight size={16} />
                     </a>
                  </div>
               </motion.div>
               
               {/* Network / Scale (Col 6) */}
               <motion.div 
                  initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                  className="col-span-1 md:col-span-6 bg-gradient-to-br from-blue-50/70 to-indigo-100/50 backdrop-blur-2xl border border-white/80 rounded-[2rem] p-8 md:p-10 shadow-[8px_8px_24px_rgba(170,190,210,0.4),-8px_-8px_24px_rgba(255,255,255,0.8)] relative overflow-hidden group min-h-[300px] flex flex-col justify-end"
               >
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
                  
                  <div className="absolute top-8 left-8">
                     <div className="w-12 h-12 bg-blue-100 border border-blue-200 rounded-[1rem] flex items-center justify-center text-blue-600 shadow-inner group-hover:scale-105 transition-transform"><BookOpen size={24} /></div>
                  </div>

                  <div className="z-10 mt-16">
                     <h3 className="text-3xl font-bold tracking-tighter mb-2 text-blue-950">Open Ecosystem.</h3>
                     <p className="text-sm opacity-70 mb-4 max-w-sm">Every CLI push becomes part of a fully searchable, taggable open-source directory for the community.</p>
                     <div className="flex gap-2">
                        <span className="text-[10px] uppercase tracking-widest font-bold bg-blue-600 text-white px-3 py-1 rounded-full shadow-sm">Verified Creators</span>
                     </div>
                  </div>
               </motion.div>
             </div>

             {/* COMMUNITY HIGHLIGHTS DIVIDER */}
             <div className="flex items-center gap-4 mt-8 mb-4">
               <div className="w-12 h-px bg-black opacity-30"></div>
               <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-800">Community Showcase</span>
               <div className="flex-1 h-px bg-gradient-to-r from-black/20 to-transparent"></div>
             </div>

             {/* TOP STARRED & LATEST GRID */}
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-min">
                
                {/* Top Starred Column (Left - 7 cols) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                   <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-gray-500 mb-2 flex items-center gap-2"><Star size={16} /> Top Starred (GitHub)</h4>
                   
                   <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white/50 backdrop-blur-xl border border-white/80 p-6 rounded-[2rem] shadow-[8px_8px_24px_rgba(170,190,210,0.4),-8px_-8px_24px_rgba(255,255,255,0.8)] hover:shadow-[12px_12px_32px_rgba(170,190,210,0.4),-12px_-12px_32px_rgba(255,255,255,1)] transition-shadow group flex flex-col md:flex-row gap-6 items-start md:items-center">
                     <div className="w-20 h-20 rounded-[1.5rem] bg-orange-100/80 border border-white flex items-center justify-center text-orange-600 shrink-0 shadow-[inset_2px_2px_4px_rgba(170,190,210,0.3),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] group-hover:scale-105 transition-transform"><Zap size={32} /></div>
                     <div className="flex-1">
                        <div className="flex justify-between items-center mb-1 border-b border-black/5 pb-2">
                           <h3 className="text-xl font-bold tracking-tight group-hover:text-blue-600 transition-colors">turbopack-tools</h3>
                           <span className="flex items-center gap-1 text-xs font-bold bg-yellow-100 border border-yellow-200 text-yellow-800 px-3 py-1 rounded-full"><Star size={12} fill="currentColor" /> 4.2k</span>
                        </div>
                        <p className="text-sm opacity-70 mb-4 mt-2 leading-relaxed">Extremely fast build tools for the modern frontend environment, powered by Rust abstractions.</p>
                        <div className="flex gap-2">
                           <span className="text-[10px] uppercase font-bold tracking-widest bg-black/5 px-3 py-1 rounded-full text-gray-600">DevTools</span>
                        </div>
                     </div>
                   </motion.div>

                   <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-white/50 backdrop-blur-xl border border-white/80 p-6 rounded-[2rem] shadow-[8px_8px_24px_rgba(170,190,210,0.4),-8px_-8px_24px_rgba(255,255,255,0.8)] hover:shadow-[12px_12px_32px_rgba(170,190,210,0.4),-12px_-12px_32px_rgba(255,255,255,1)] transition-shadow group flex flex-col md:flex-row gap-6 items-start md:items-center">
                     <div className="w-20 h-20 rounded-[1.5rem] bg-slate-800 border border-slate-700 flex items-center justify-center text-white shrink-0 shadow-[4px_4px_12px_rgba(170,190,210,0.5)] group-hover:scale-105 transition-transform"><Terminal size={32} /></div>
                     <div className="flex-1">
                        <div className="flex justify-between items-center mb-1 border-b border-black/5 pb-2">
                           <h3 className="text-xl font-bold tracking-tight group-hover:text-blue-600 transition-colors">v-term</h3>
                           <span className="flex items-center gap-1 text-xs font-bold bg-yellow-100 border border-yellow-200 text-yellow-800 px-3 py-1 rounded-full"><Star size={12} fill="currentColor" /> 2.8k</span>
                        </div>
                        <p className="text-sm opacity-70 mb-4 mt-2 leading-relaxed">A modern, web-GL based terminal emulator built for the browser, shipping at ~15kb.</p>
                        <div className="flex gap-2">
                           <span className="text-[10px] uppercase font-bold tracking-widest bg-black/5 px-3 py-1 rounded-full text-gray-600">Utility</span>
                        </div>
                     </div>
                   </motion.div>
                </div>

                {/* Latest Posts Column (Right - 5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                   <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-gray-500 mb-2 flex items-center gap-2"><Sparkles size={16} /> Latest Drops</h4>
                   
                   <div className="bg-white/40 backdrop-blur-2xl border border-white/80 rounded-[2rem] p-6 shadow-[8px_8px_24px_rgba(170,190,210,0.4),-8px_-8px_24px_rgba(255,255,255,0.8)] flex flex-col gap-4">
                      
                      {[
                        { title: 'Oceanic-UI', user: <Smile size={18} />, color: 'bg-cyan-100 text-cyan-600 border-cyan-200', time: '2h ago' },
                        { title: 'react-use-gesture', user: <Ghost size={18} />, color: 'bg-purple-100 text-purple-600 border-purple-200', time: '5h ago' },
                        { title: 'Supabase-Auth-Helpers', user: <Zap size={18} />, color: 'bg-green-100 text-green-600 border-green-200', time: '1d ago' },
                        { title: 'NextJS Bento Template', user: <User size={18} />, color: 'bg-rose-100 text-rose-600 border-rose-200', time: '2d ago' },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-white transition-colors shadow-sm cursor-pointer border border-transparent hover:border-white/80 group">
                           <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center border shadow-inner ${item.color}`}>
                                {item.user}
                              </div>
                              <div>
                                <h5 className="text-sm font-bold tracking-tight group-hover:text-blue-600 transition-colors uppercase">{item.title}</h5>
                                <span className="text-[10px] opacity-40 uppercase tracking-[0.2em]">{item.time}</span>
                              </div>
                           </div>
                           <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-blue-600" />
                        </div>
                      ))}
                      
                   </div>
                   
                   <button className="text-xs font-bold uppercase tracking-[0.2em] text-center py-6 hover:text-blue-600 transition-colors mt-2 text-gray-800 border bg-white/40 backdrop-blur-sm border-white/80 rounded-[2rem] shadow-[4px_4px_12px_rgba(170,190,210,0.4),-4px_-4px_12px_rgba(255,255,255,0.9)]">
                     + View Complete Directory
                   </button>
                </div>
             </div>

             {/* INITIAL POSTS DIVIDER */}
             <div className="flex items-center gap-4 mt-8 mb-4">
               <div className="w-12 h-px bg-black opacity-30"></div>
               <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-800">Initial Posts</span>
               <div className="flex-1 h-px bg-gradient-to-r from-black/20 to-transparent"></div>
             </div>

             {/* INITIAL POSTS GRID */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Mega Project - Greenpenny */}
                <motion.div 
                   initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                   className="bg-gradient-to-br from-green-50/70 to-emerald-100/50 backdrop-blur-2xl border border-white/80 rounded-[2rem] p-4 md:p-12 shadow-[8px_8px_24px_rgba(170,190,210,0.4),-8px_-8px_24px_rgba(255,255,255,0.8)] relative overflow-hidden group min-h-[400px] flex flex-col justify-end"
                >
                   <div className="absolute top-[-50%] right-[-10%] w-[600px] h-[600px] rounded-full border-[40px] border-green-400/10 blur-xl group-hover:scale-105 transition-transform duration-1000 -z-10"></div>
                   <div className="absolute top-4 left-4 md:top-8 md:left-8 text-[10px] font-bold text-green-700 bg-white/60 px-3 py-1 rounded-full uppercase tracking-widest shadow-[2px_2px_4px_rgba(170,190,210,0.3)]">[01] INFER_GENESIS_PROJECT</div>
                   
                   <div className="bg-white/70 backdrop-blur-xl p-6 md:p-8 rounded-[2rem] border border-white shadow-[6px_6px_16px_rgba(170,190,210,0.3),-6px_-6px_16px_rgba(255,255,255,0.8)] max-w-xl">
                     <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
                       <h3 className="text-2xl md:text-3xl font-bold tracking-tighter text-green-950 break-words">greenpenny.v1</h3>
                       <a href="#" className="w-10 h-10 shrink-0 bg-black text-white rounded-[1rem] flex items-center justify-center hover:bg-green-600 transition-colors shadow-[4px_4px_8px_rgba(170,190,210,0.5)]"><ArrowRight size={18} /></a>
                     </div>
                     <p className="text-sm opacity-80 leading-relaxed mb-6 font-sans">
                       Sustainable finance tracking platform that calculates the ecological impact of your daily spending. Built with React and standard utilities.
                     </p>
                     <div className="flex gap-2">
                       <span className="text-[10px] uppercase tracking-widest font-bold bg-green-200 text-green-900 px-3 py-1 rounded-full shadow-[inset_1px_1px_2px_rgba(255,255,255,0.8),1px_1px_4px_rgba(170,190,210,0.3)]">Open Source</span>
                       <span className="text-[10px] uppercase tracking-widest font-bold bg-white border border-green-200 text-black px-3 py-1 rounded-full shadow-[inset_1px_1px_2px_rgba(255,255,255,0.8),1px_1px_4px_rgba(170,190,210,0.3)]">FinTech</span>
                     </div>
                   </div>
                </motion.div>

                {/* Keep Earth Blue Post */}
                <motion.div 
                   initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                   className="bg-gradient-to-br from-blue-50/70 to-cyan-100/50 backdrop-blur-2xl border border-white/80 rounded-[2rem] p-4 md:p-12 shadow-[8px_8px_24px_rgba(170,190,210,0.4),-8px_-8px_24px_rgba(255,255,255,0.8)] relative overflow-hidden group min-h-[400px] flex flex-col justify-end"
                >
                   <div className="absolute top-[-50%] right-[-10%] w-[600px] h-[600px] rounded-full border-[40px] border-blue-400/10 blur-xl group-hover:scale-105 transition-transform duration-1000 -z-10"></div>
                   <div className="absolute top-4 left-4 md:top-8 md:left-8 text-[10px] font-bold text-blue-700 bg-white/60 px-3 py-1 rounded-full uppercase tracking-widest shadow-[2px_2px_4px_rgba(170,190,210,0.3)]">[02] KEEPEARTHBLUE_INIT</div>
                   
                   <div className="bg-white/70 backdrop-blur-xl p-6 md:p-8 rounded-[2rem] border border-white shadow-[6px_6px_16px_rgba(170,190,210,0.3),-6px_-6px_16px_rgba(255,255,255,0.8)] max-w-xl">
                     <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
                       <h3 className="text-2xl md:text-3xl font-bold tracking-tighter text-blue-950 break-words">keepearthblue.io</h3>
                       <a href="#" className="w-10 h-10 shrink-0 bg-black text-white rounded-[1rem] flex items-center justify-center hover:bg-blue-600 transition-colors shadow-[4px_4px_8px_rgba(170,190,210,0.5)]"><ArrowRight size={18} /></a>
                     </div>
                     <p className="text-sm opacity-80 leading-relaxed mb-6 font-sans">
                       Global ocean conservation data viz dashboard. Real-time metrics on marine life health, plastic density and temperature anomalies.
                     </p>
                     <div className="flex gap-2">
                       <span className="text-[10px] uppercase tracking-widest font-bold bg-blue-200 text-blue-900 px-3 py-1 rounded-full">Data Viz</span>
                       <span className="text-[10px] uppercase tracking-widest font-bold bg-white border border-blue-200 text-black px-3 py-1 rounded-full">Climate</span>
                     </div>
                   </div>
                </motion.div>
             </div>
             
           </div>
        </div>
      </section>

      {/* Community Call to Action */}
      <section id="community" className="py-24 px-6 relative z-10 w-full mb-12">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="max-w-[1400px] mx-auto bg-white/40 backdrop-blur-2xl border border-white/80 p-12 md:p-24 rounded-[3rem] shadow-[12px_12px_36px_rgba(170,190,210,0.4),-12px_-12px_36px_rgba(255,255,255,0.8)] text-center relative overflow-hidden"
        >
          {/* Subtle decoration */}
          <div className="absolute top-10 left-10 text-[100px] opacity-5"><QuoteIcon /></div>
          
          <div className="inline-flex items-center justify-center p-5 bg-black rounded-full mb-8 shadow-[6px_6px_16px_rgba(170,190,210,0.4),-6px_-6px_16px_rgba(255,255,255,0.9)] text-white">
            <Users size={32} />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">Built by us.<br/><span className="text-blue-600 italic font-normal">Showcase for all.</span></h2>
          <p className="text-gray-700 mx-auto max-w-2xl mb-12 text-lg md:text-xl font-sans opacity-90 leading-relaxed border-l-4 border-blue-500 pl-6 text-left">
            We are evolving from a private studio into a community gallery. Submit your open-source products, repositories, and workflows to be featured on Infer.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button className="bg-black text-white px-10 py-5 text-sm font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-blue-600 hover:scale-105 transition-all duration-300 w-full md:w-auto">
              Request Early Access
            </button>
            <div className="flex -space-x-4 opacity-80 scale-90">
               {creators.slice(0, 4).map((c, i) => (
                 <div key={i} className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm border-2 border-white shadow-sm overflow-hidden ${c.color}`}>{c.icon}</div>
               ))}
               <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-xs border border-dashed border-gray-400 bg-white/40 backdrop-blur-md text-gray-600 hover:bg-white cursor-pointer">+</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-black/10 text-xs text-gray-800 font-bold uppercase tracking-[0.2em] relative z-10 bg-white/40 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center text-sm shadow-sm">I</div>
            <span>© {new Date().getFullYear()} Infer Studio. Built with precision.</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-blue-600 transition-colors">X (Twitter)</a>
            <a href="#" className="hover:text-blue-600 transition-colors">GitHub</a>
            <a href="#" className="hover:text-blue-600 transition-colors">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function QuoteIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 17h3l2-4V7h-6v6h3zM6 17h3l2-4V7H5v6h3z" />
    </svg>
  );
}
