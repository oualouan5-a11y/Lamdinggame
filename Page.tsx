import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  FaWindows, FaAndroid, FaApple, FaPlay, FaDownload, 
  FaShieldAlt, FaGamepad, FaZap, FaUsers, FaSync, 
  FaChevronDown, FaDiscord, FaCheckCircle, FaLock 
} from 'react-icons/fa';

// --- TYPE DEFINITIONS & DUMMY DATA ---
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

interface StepProps {
  num: string;
  title: string;
  desc: string;
}

interface FAQItemProps {
  question: string;
  answer: string;
}

const features: FeatureCardProps[] = [
  { icon: <FaZap className="text-cyan-400 text-2xl" />, title: "Optimized Performance", desc: "Experience ultra-smooth 120 FPS gameplay with zero thermal throttling architecture." },
  { icon: <FaGamepad className="text-purple-400 text-2xl" />, title: "Cross-Play Enabled", desc: "Seamlessly squad up with friends across PC, Android, and iOS devices instantly." },
  { icon: <FaSync className="text-emerald-400 text-2xl" />, title: "Weekly Content Drops", desc: "Fresh maps, limited-time live events, and exclusive cosmetics added every Friday." },
  { icon: <FaUsers className="text-blue-400 text-2xl" />, title: "Secure Anti-Cheat", desc: "Fair play guaranteed by our next-gen, kernel-level server-side integrity validation." }
];

const faqs: FAQItemProps[] = [
  { question: "What are the minimum system requirements?", answer: "For PC: Windows 10/11, GTX 1060 or equivalent, 8GB RAM. For Mobile: iOS 14+ / Android 9.0+ with at least 4GB RAM." },
  { question: "Is this access version free to play?", answer: "Yes. The base setup tutorial and complete early access client download are 100% free of charge." },
  { question: "How long does the verification process take?", answer: "Once the security steps are verified through the locker gateway, your unique hardware access token unlocks immediately." }
];

export default function EpicGamingLanding() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verificationProgress, setVerificationProgress] = useState<number>(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Simulated live counter values
  const [livePlayers, setLivePlayers] = useState<number>(244510);
  useEffect(() => {
    const interval = setInterval(() => {
      setLivePlayers(prev => prev + Math.floor(Math.random() * 15) - 7);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Simulated Locker Activation Trigger
  const handleTriggerLocker = () => {
    setIsVerifying(true);
    setVerificationProgress(0);
    
    // Smooth progress simulation
    const interval = setInterval(() => {
      setVerificationProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(interval);
          setIsVerifying(false);
          setIsUnlocked(true);
          // Auto-scroll to download links after unlocking
          document.getElementById('download-hub')?.scrollIntoView({ behavior: 'smooth' });
          return 100;
        }
        return oldProgress + 4;
      });
    }, 150);

    /* 
      ================================================================
      CPA CONTENT LOCKER INTEGRATION POINT
      ================================================================
      Replace this internal simulation function with your actual affiliate 
      network's call (e.g., OGAds, CPABuild, etc.).
      
      Example Integration:
      if (typeof call_locker === 'function') {
         call_locker(); // Calls the network overlay script
      }
      
      You can track the callback event from your network wrapper to set:
      setIsUnlocked(true);
      ================================================================
    */
  };

  return (
    <div className="bg-[#121212] text-[#f5f5f5] font-sans antialiased selection:bg-cyan-500 selection:text-black overflow-x-hidden min-h-screen">
      
      {/* GLOBAL CUSTOM SCROLLBAR CSS */}
      <style jsx global>{`
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #121212; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #3f3f3f; }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* --- STICKY NAVIGATION --- */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#121212]/80 border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-9 h-9 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-105 transition-transform" />
            <span className="font-black tracking-tighter text-xl uppercase italic bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              NEXUS<span className="text-cyan-400 font-light">CORE</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Overview</a>
            <a href="#tutorial" className="hover:text-white transition-colors">Tutorial</a>
            <a href="#gateway" className="hover:text-white transition-colors">Verification</a>
            <a href="#download-hub" className="hover:text-white transition-colors">Downloads</a>
          </div>
          <div>
            <a 
              href="#gateway" 
              className="px-5 py-2.5 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-md hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get Access
            </a>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative relative-box min-h-[90vh] flex items-center justify-center pt-10 pb-20 px-6 overflow-hidden">
        {/* Background Visual Element (Replace src with cinematic background/video asset) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-[#18181c]/70 to-[#121212] z-0" />
        <div 
          className="absolute inset-0 opacity-20 mix-blend-screen bg-cover bg-center z-0 scale-105"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1920')` }} 
          /* NOTE: Replace URL above with high-res game banner art artwork */
        />
        
        {/* Subtle Background Floating Particles */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-30 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]" />

        <div className="max-w-5xl mx-auto text-center relative z-10 mt-12">
          {/* Platform Badges */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold text-gray-300 tracking-wide backdrop-blur-md">
              <FaWindows className="text-cyan-400" /> PC Client
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold text-gray-300 tracking-wide backdrop-blur-md">
              <FaAndroid className="text-emerald-400" /> Android APK
            </span>
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold text-gray-300 tracking-wide backdrop-blur-md">
              <FaApple className="text-white" /> iOS Mobile
            </span>
          </motion.div>

          {/* Main Typography Header */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic mb-6 leading-[0.9] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500"
          >
            DOMINATE THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-[0_10px_20px_rgba(6,182,212,0.2)]">
              NEXT GENERATION
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-10 tracking-wide"
          >
            Ultimate Optimization Tutorial & Unrestricted Direct Client Access Gateway. Deploy instantly below.
          </motion.p>

          {/* Interactive Hero CTAs */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <a 
              href="#gateway"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-black uppercase tracking-wider text-sm rounded-md shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:brightness-110 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] transform hover:-translate-y-1 transition-all duration-200 text-center"
            >
              Unlock Access Token
            </a>
            <a 
              href="#tutorial"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold uppercase tracking-wider text-sm rounded-md backdrop-blur-md flex items-center justify-center gap-2 transform hover:-translate-y-1 transition-all duration-200"
            >
              <FaPlay className="text-xs text-purple-400" /> Watch Setup Guide
            </a>
          </motion.div>

          {/* Epic Live Metrics Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-3 gap-4 max-w-3xl mx-auto border-y border-white/5 py-6 bg-black/20 backdrop-blur-sm rounded-xl px-4"
          >
            <div>
              <div className="text-xl md:text-3xl font-black text-cyan-400 tracking-tight">
                {livePlayers.toLocaleString()}
              </div>
              <div className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-gray-500 mt-1 flex items-center justify-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" /> Active Live In-Game
              </div>
            </div>
            <div className="border-x border-white/5">
              <div className="text-xl md:text-3xl font-black text-white tracking-tight">1.8M+</div>
              <div className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-gray-500 mt-1">Total Downloads</div>
            </div>
            <div>
              <div className="text-xl md:text-3xl font-black text-purple-400 tracking-tight">★ 4.92</div>
              <div className="text-[10px] md:text-xs uppercase font-bold tracking-widest text-gray-500 mt-1">Community Rating</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- GAME FEATURES SECTION --- */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-3">Engine Mechanics</h2>
          <p className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic">Engineered for Elite Tier Performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-[#1c1c22]/60 border border-white/5 p-8 rounded-2xl relative overflow-hidden group transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              {/* Corner Ambient Radial Glow effect */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all duration-500" />
              
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-cyan-500/30 transition-colors">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold uppercase tracking-tight mb-3 text-white group-hover:text-cyan-400 transition-colors">
                {feat.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- TUTORIAL & TECHNICAL FAQS --- */}
      <section id="tutorial" className="py-24 bg-gradient-to-b from-transparent via-[#16161a] to-transparent px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Step-by-Step System */}
          <div className="lg:col-span-7">
            <h2 className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-3">Deployment Routine</h2>
            <p className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic mb-10">Deployment Procedure</p>

            <div className="space-y-6 relative before:absolute before:left-[27px] before:top-4 before:bottom-4 before:w-[2px] before:bg-white/5">
              {[
                { num: "01", title: "Complete Security Handshake", desc: "Initiate system clearance routing via the encrypted anti-bot firewall below." },
                { num: "02", title: "Extract Device Package Payload", desc: "Your tailored download link token generates once validation returns active metrics." },
                { num: "03", title: "Launch Client Terminal", desc: "Run your system installation script executable, authenticate, and enter the lobby." }
              ].map((step, i) => (
                <div key={i} className="flex gap-6 relative group">
                  <div className="w-14 h-14 rounded-full bg-[#1c1c22] border border-white/10 flex items-center justify-center font-black text-sm text-cyan-400 shrink-0 shadow-lg group-hover:border-cyan-400/40 transition-colors z-10">
                    {step.num}
                  </div>
                  <div className="bg-[#1c1c22]/40 border border-white/5 rounded-2xl p-6 flex-1 hover:border-white/10 transition-colors">
                    <h4 className="font-bold text-lg text-white mb-1">{step.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Accordion FAQ Component */}
          <div className="lg:col-span-5 bg-[#1c1c22]/50 border border-white/5 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-xl font-black uppercase tracking-tight mb-6 text-white flex items-center gap-2">
              System Support Core
            </h3>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <button 
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full flex items-center justify-between text-left font-bold text-sm text-gray-200 hover:text-white py-2 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <FaChevronDown className={`text-xs text-gray-500 transition-transform duration-300 ${activeFaq === idx ? 'rotate-180 text-cyan-400' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === idx && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs text-gray-400 pt-2 leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* --- IN-GAME MEDIA CAROUSEL --- */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div>
            <h2 className="text-xs uppercase tracking-widest text-cyan-400 font-bold mb-3">Visual Matrix</h2>
            <p className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic">In-Engine Render Captures</p>
          </div>
          <div className="text-xs text-gray-500 font-bold uppercase tracking-widest">◀ Drag or Swipe Canvas ▶</div>
        </div>

        {/* Scaled Gallery Track */}
        <div className="flex gap-6 overflow-x-auto px-6 md:px-[10%] pb-8 snap-x no-scrollbar">
          {[
            'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800'
          ].map((url, index) => (
            <div 
              key={index} 
              className="w-[300px] md:w-[450px] shrink-0 snap-center bg-[#1c1c22] border border-white/5 rounded-2xl overflow-hidden group relative cursor-crosshair"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60" />
              <img 
                src={url} 
                alt={`Game Preview Screen ${index + 1}`}
                className="w-full h-[220px] md:h-[280px] object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                /* NOTE: Replace image src dimensions with raw asset panels/screenshots */
              />
              <div className="absolute bottom-4 left-4 z-20">
                <span className="text-[10px] uppercase font-black tracking-widest bg-black/60 border border-white/10 px-2.5 py-1 rounded text-cyan-400 backdrop-blur-md">
                  Zone Sector alpha-0{index + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CONTENT LOCKER SECURITY GATEWAY --- */}
      <section id="gateway" className="py-24 px-6 relative">
        {/* Glow ambient anchors */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
        
        <div className="max-w-3xl mx-auto bg-gradient-to-b from-[#1c1c22] to-[#141418] border border-white/10 rounded-3xl p-8 md:p-12 relative z-10 shadow-2xl text-center">
          
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center mx-auto mb-6 shadow-xl">
            {isUnlocked ? <FaCheckCircle className="text-3xl text-emerald-400" /> : <FaLock className="text-2xl text-cyan-400" />}
          </div>

          <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white mb-3">
            {isUnlocked ? "SECURITY VALIDATION RECOVERY VERIFIED" : "HARDWARE DEVICE TOKEN ENCRYPTION"}
          </h3>
          <p className="text-gray-400 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Verify automated execution telemetry integrity checks to sync and release binary installation keys.
          </p>

          {/* PLACEHOLDER WRAPPER FOR CPA HARD-CODE FIELD */}
          <div className="bg-black/40 border border-white/5 rounded-2xl p-6 mb-8 max-w-md mx-auto">
            
            {/* 
              ================================================================
              <!-- CONTENT LOCKER CODE PLACEHOLDER AREA -->
              You can overlay your dynamic script iframe elements inside here.
              ================================================================
            */}

            {!isUnlocked && !isVerifying && (
              <button 
                onClick={handleTriggerLocker}
                className="w-full py-4 bg-white text-black hover:bg-cyan-400 font-black uppercase tracking-wider text-xs rounded-md transition-all duration-300 shadow-md flex items-center justify-center gap-2"
              >
                Trigger Automated Verification
              </button>
            )}

            {isVerifying && (
              <div className="space-y-3 py-2 text-left">
                <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-gray-400">
                  <span className="animate-pulse text-cyan-400">Syncing Protocol Handshake...</span>
                  <span>{verificationProgress}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${verificationProgress}%` }}
                    transition={{ ease: "easeOut" }}
                  />
                </div>
              </div>
            )}

            {isUnlocked && (
              <div className="py-2 text-center text-emerald-400 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2">
                <FaCheckCircle /> Access Token Authorized & Synced
              </div>
            )}

          </div>

          {/* Anti-Bot trust badging */}
          <div className="flex items-center justify-center gap-6 text-gray-500 text-xs font-bold uppercase tracking-widest border-t border-white/5 pt-6">
            <span className="flex items-center gap-1.5"><FaShieldAlt className="text-cyan-500/60" /> SSL SECURE 256</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
            <span>CAPTCHA COMPLIANT</span>
          </div>

        </div>
      </section>

      {/* --- DOWNLOAD HUBS SECTION --- */}
      <section id="download-hub" className="py-24 bg-black/30 border-t border-white/5 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-3">Payload Matrix</h2>
          <p className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic mb-4">Download Hub Client Matrices</p>
          <p className="text-gray-400 text-sm max-w-xl mx-auto mb-12">
            {!isUnlocked 
              ? "⚠️ Downloads are restricted. Authenticate device handshake above to enable links." 
              : "✅ Device authorization status verified. Select package below."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Windows Client", icon: <FaWindows />, sub: "v1.4.2 EXE", color: "hover:border-cyan-500/40 hover:text-cyan-400", link: "#" },
              { label: "Android APK", icon: <FaAndroid />, sub: "v1.4.2 Direct", color: "hover:border-emerald-500/40 hover:text-emerald-400", link: "#" },
              { label: "iOS Universal", icon: <FaApple />, sub: "App Store Mobile", color: "hover:border-white/40 hover:text-white", link: "#" },
              { label: "macOS Binary", icon: <FaApple />, sub: "Apple Silicon DMG", color: "hover:border-purple-500/40 hover:text-purple-400", link: "#" }
            ].map((platform, idx) => {
              const Component = isUnlocked ? 'a' : 'button';
              return (
                <Component
                  key={idx}
                  href={isUnlocked ? platform.link : undefined}
                  disabled={!isUnlocked}
                  className={`p-6 bg-[#1c1c22]/40 border ${isUnlocked ? 'border-white/10 cursor-pointer ' + platform.color : 'border-white/5 opacity-40 cursor-not-allowed'} rounded-2xl flex flex-col items-center gap-3 transition-all duration-300 relative group`}
                  /* NOTE: Replace 'platform.link' definitions with direct app storage download URLs */
                >
                  <div className="text-3xl mb-1">{platform.icon}</div>
                  <div>
                    <div className="font-bold text-sm tracking-tight text-white">{platform.label}</div>
                    <div className="text-[10px] font-medium text-gray-500 mt-0.5">{platform.sub}</div>
                  </div>
                  {isUnlocked && (
                    <div className="absolute bottom-3 right-3 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      <FaDownload />
                    </div>
                  )}
                </Component>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- COMMUNITY DISCORD PROMO SECTION --- */}
      <section className="py-24 px-6 max-w-5xl mx-auto relative">
        <div className="bg-gradient-to-r from-[#5865F2]/10 via-[#5865F2]/5 to-transparent border border-[#5865F2]/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-[#5865F2]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center gap-6 text-center md:text-left flex-col md:flex-row">
            <div className="w-16 h-16 rounded-2xl bg-[#5865F2] flex items-center justify-center text-3xl shadow-lg text-white">
              <FaDiscord />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white mb-2">Connect with Command Hub</h3>
              <p className="text-gray-400 text-sm max-w-md"> Join strategies, community tournaments, and patch reviews.</p>
              <div className="flex items-center gap-4 justify-center md:justify-start mt-3 text-xs font-bold uppercase tracking-wider text-gray-500">
                <span className="text-[#5865F2]">74,210 Members</span>
                <span className="w-1 h-1 bg-white/20 rounded-full" />
                <span className="text-emerald-400">12,490 Online</span>
              </div>
            </div>
          </div>

          <a 
            href="https://discord.gg" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-6 py-3.5 bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold uppercase tracking-wider text-xs rounded-md shadow-lg transition-all duration-200 shrink-0"
          >
            Join Discord Channel
          </a>
        </div>
      </section>

      {/* --- ULTRA MINIMAL FOOTER --- */}
      <footer className="border-t border-white/5 bg-[#0e0e10] py-16 px-6 text-xs text-gray-600">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">
          
          <div className="max-w-md space-y-4">
            <div className="font-black tracking-tighter text-sm uppercase italic text-gray-400">
              NEXUS<span className="text-cyan-500 font-light">CORE</span>
            </div>
            <p className="leading-relaxed">
              Disclaimer: This platform serves strictly as an educational tutorial and framework companion gateway system. Brand names, console references, and associated trademarks remain the protected property of their respective creators.
            </p>
            <p>© 2026 NexusCore Inc. All rights reserved.</p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 font-bold uppercase tracking-widest text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-white transition-colors">Contact API</a>
          </div>

        </div>
      </footer>

    </div>
  );
}
