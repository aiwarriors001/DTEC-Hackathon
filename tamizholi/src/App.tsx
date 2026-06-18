/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  ChevronRight,
  BookOpen,
  ArrowRight,
  CheckCircle,
  Award,
  Book,
  Globe,
  Compass,
  Heart,
  MessageCircle,
  Send,
  Menu,
  X,
  LogIn,
  User,
  Eye,
  EyeOff,
  Mail,
  Lock,
  UserPlus
} from "lucide-react";

import { HeroScene } from "./components/HeroScene";
import { AIPronunciationEvaluator } from "./components/AIPronunciationEvaluator";
import { SangamLiterature } from "./components/SangamLiterature";
import { SangamTimeline } from "./components/SangamTimeline";
import { AIPechSothanai } from "./components/AIPechSothanai";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "ai-speech">("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [messageSubmitted, setMessageSubmitted] = useState(false);

  // Login state
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError("மின்னஞ்சல் மற்றும் கடவுச்சொல் தேவை");
      return;
    }
    setLoginLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoggedIn(true);
      setLoginLoading(false);
      setLoginOpen(false);
      setLoginEmail("");
      setLoginPassword("");
    }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Signup state
  const [signupOpen, setSignupOpen] = useState(false);
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [signupError, setSignupError] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError("");
    if (!signupName.trim() || !signupEmail.trim() || !signupPassword.trim()) {
      setSignupError("பெயர், மின்னஞ்சல் மற்றும் கடவுச்சொல் தேவை");
      return;
    }
    if (signupPassword !== signupConfirm) {
      setSignupError("கடவுச்சொல்கள் பொருந்தவில்லை");
      return;
    }
    if (signupPassword.length < 6) {
      setSignupError("கடவுச்சொல் குறைந்தது 6 எழுத்துகள் தேவை");
      return;
    }
    setSignupLoading(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      setSignupLoading(false);
      setSignupOpen(false);
      setSignupName("");
      setSignupEmail("");
      setSignupPassword("");
      setSignupConfirm("");
    }, 1200);
  };

  const switchToSignup = () => {
    setLoginOpen(false);
    setLoginEmail("");
    setLoginPassword("");
    setLoginError("");
    setTimeout(() => setSignupOpen(true), 150);
  };

  const switchToLogin = () => {
    setSignupOpen(false);
    setSignupName("");
    setSignupEmail("");
    setSignupPassword("");
    setSignupConfirm("");
    setSignupError("");
    setTimeout(() => setLoginOpen(true), 150);
  };

  // Monitor scroll height to trigger floating header blur effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when modals are open
  useEffect(() => {
    if (loginOpen || signupOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [loginOpen, signupOpen]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userEmail.trim()) {
      setMessageSubmitted(true);
      setTimeout(() => {
        setMessageSubmitted(false);
        setUserEmail("");
      }, 4000);
    }
  };

  // If on AI speech page, render it full-screen
  if (currentPage === "ai-speech") {
    return <AIPechSothanai onBack={() => setCurrentPage("home")} />;
  }

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#1A1A1A] font-sans antialiased relative selection:bg-amber-100 selection:text-amber-900">
      
      {/* ========================================
          STICKY NAVIGATION BAR
          ======================================== */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? "py-3 bg-white/70 backdrop-blur-xl border-b border-stone-200/30 shadow-sm" 
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left spacer where logo was */}
          <div className="w-9 h-9" />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {[
              { label: "முகப்பு", href: "#mugappu" },
              { label: "தமிழ் பற்றி", href: "#about" },
              { label: "சங்க இலக்கியம்", href: "#sangam" },
              { label: "காலக்கோடு", href: "#kalakkodu" },
              { label: "ஒலிப்பயிற்சி", href: "#semmozhi" },
              { label: "தொடர்புகள்", href: "#todarpugal" }
            ].map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="px-4 py-2 rounded-xl text-stone-700 hover:text-brand-dark hover:bg-stone-50 font-bold text-sm transition-all relative"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Login Button (Desktop) */}
          <div className="hidden md:block">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/60 text-amber-900 font-bold text-xs transition-all cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                  <User className="w-3.5 h-3.5 text-white" />
                </div>
                <span>வெளியேறு</span>
              </button>
            ) : (
              <button
                onClick={() => setLoginOpen(true)}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1A1A1A] hover:bg-stone-800 text-[#FFFDF8] font-bold text-xs transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>உள்நுழை</span>
              </button>
            )}
          </div>

          {/* Mobile responsive toggle + login */}
          <div className="md:hidden flex items-center gap-2">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-sm"
              >
                <User className="w-4 h-4 text-white" />
              </button>
            ) : (
              <button
                onClick={() => setLoginOpen(true)}
                className="p-2 text-[#1A1A1A] hover:bg-stone-100 rounded-lg transition-colors focus:outline-none"
              >
                <LogIn className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1A1A1A] hover:bg-stone-100 rounded-lg transition-colors focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Fullscreen Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-xl border-b border-stone-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1.5">
                {[
                  { label: "முகப்பு", href: "#mugappu" },
                  { label: "தமிழ் பற்றி", href: "#about" },
                  { label: "சங்க இலக்கியம்", href: "#sangam" },
                  { label: "காலக்கோடு", href: "#kalakkodu" },
                  { label: "ஒலிப்பயிற்சி", href: "#semmozhi" },
                  { label: "தொடர்புகள்", href: "#todarpugal" }
                ].map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-stone-700 hover:bg-stone-50 hover:text-brand-dark font-extrabold text-sm transition-all"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>


      {/* ========================================
          HERO SECTION (Fullscreen WebGL/3D letterscape)
          ======================================== */}
      <section
        id="mugappu"
        className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-theme-hero"
      >
        {/* Floating 3D letter & orb canvas container */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <HeroScene />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative pointer-events-none flex flex-col items-center justify-center min-h-[50vh]">
          <motion.div 
            className="text-center select-none pointer-events-auto -translate-y-4 sm:-translate-y-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: "easeOut" }}
          >
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-brand-dark tracking-tighter drop-shadow-[0_4px_16px_rgba(255,253,248,0.95)]">
              தமிழொலி
            </h1>
            <div className="mt-8 max-w-2xl mx-auto space-y-4 px-4">
              <p className="text-base sm:text-lg md:text-xl font-bold text-stone-800 leading-relaxed drop-shadow-sm">
                தமிழ் ஒலியியல் மற்றும் தூய உச்சரிப்புப் பயிற்சித் கூடம். ழகரம், ளகரம், றகரம் போன்ற செம்மொழியின் தனித்துவமான ஒலி அமைப்புகளைக் கேட்டு, பழகி, நெஞ்சார உணர்வதற்கான கலைப்பீடம்.
              </p>
              <p className="text-xs sm:text-sm font-medium text-stone-500 font-sans tracking-wide leading-relaxed">
                Discover the exquisite phonology and phonetic legacy of Classical Tamil. A dedicated sanctuary to listen, practice, and celebrate the pure accent structures of one of the world's oldest surviving classical languages.
              </p>
            </div>

            {/* AI Tamil Speak Checker Button */}
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            >
              <button
                onClick={() => setCurrentPage("ai-speech")}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#1A1A1A] via-stone-800 to-[#1A1A1A] text-brand-gold font-black text-sm shadow-2xl shadow-stone-900/30 hover:shadow-stone-900/50 transition-all duration-300 overflow-hidden active:scale-95 cursor-pointer border-0"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Sparkles className="w-5 h-5 text-amber-400 relative z-10" />
                <span className="relative z-10">யாழ் AI — தமிழ் பேச்சு சோதனை</span>
                <ChevronRight className="w-4 h-4 text-amber-400/60 group-hover:text-amber-400 group-hover:translate-x-1 transition-all relative z-10" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* ========================================
          ABOUT TAMIL SECTION
          ======================================== */}
      <section
        id="about"
        className="py-24 bg-theme-about relative border-y border-stone-100 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#1A1A1A 0.5px, transparent 0.5px)", backgroundSize: "20px 20px" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Large 3D Rotating sculpture or aesthetic illustrative visual cards */}
            <div className="lg:col-span-5 flex justify-center order-last lg:order-first">
              <motion.div 
                initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, type: "spring" }}
                className="w-full max-w-sm rounded-3xl p-4 bg-white border border-stone-200/60 shadow-2xl relative overflow-hidden group color-glow-amber"
              >
                <img
                  src="https://wallpapercave.com/wp/wp9554515.jpg"
                  alt="Tamil Heritage"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto rounded-2xl object-cover select-none shadow-md transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </motion.div>
            </div>

            {/* Typography column */}
            <motion.div 
              className="lg:col-span-7 space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight leading-tight">
                உலகின் தொன்மையான செம்மொழி
              </h2>

              <p className="text-sm text-stone-600 leading-relaxed font-sans">
                தமிழ் என்பது வெறும் பேச்சு மொழியல்ல, அது இரண்டாயிரத்து ஐந்நூறு ஆண்டுகளுக்கு மேற்பட்ட செழுமையான இலக்கியங்களை உடைய செவ்வியல் மொழியாகும். உலகத்தில் மிக நீண்ட காலம் உயிர்ப்புடன் இருக்கும் மொழிகளில் முதன்மையானது.
              </p>

              {/* Informational list highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100/60 flex items-center justify-center text-amber-800 p-1 shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-amber-800" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-800 block">நீண்ட இலக்கிய மரபு</span>
                    <span className="text-xs text-stone-500">தொல்காப்பியம் முதல் இன்றைய புதுக்கவிதை வரையுள்ள நீண்ட தொடர்ச்சி.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100/60 flex items-center justify-center text-amber-800 p-1 shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-amber-800" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-800 block">உலகளாவிய மக்கள் சமூகம்</span>
                    <span className="text-xs text-stone-500">இந்தியா, இலங்கை, மலேசியா, சிங்கப்பூர் உட்பட எண்பது மில்லியனுக்கும் அதிகமான மக்கள்.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100/60 flex items-center justify-center text-amber-800 p-1 shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-amber-800" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-800 block">ஒலி பாதுகாப்பு</span>
                    <span className="text-xs text-stone-500">அழிவின் விளிம்பில் இருக்கும் 'ழ' போன்ற தனித்துவமான தமிழ் ஒலிகளைப் பாதுகாத்தல்.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-amber-100/60 flex items-center justify-center text-amber-800 p-1 shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-amber-800" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-800 block">டிஜிட்டல் உருமாற்றம்</span>
                    <span className="text-xs text-stone-500">இணையத் தமிழ், கணினித் தமிழ் மற்றும் செயற்கை நுண்ணறிவு வழி உச்சரிப்புச் சரிபார்ப்பு.</span>
                  </div>
                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ========================================
          SANGAM LITERATURE SECTION
          ======================================== */}
      <section
        id="sangam"
        className="py-24 bg-theme-sangam border-t border-stone-100/40 relative"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-100/20 rounded-full blur-3xl pointer-events-none -mt-40 -mr-40" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section banner */}
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight leading-none">
              சங்க இலக்கியத்தின் பெருமை
            </h2>
            <p className="text-xs text-stone-500 leading-relaxed max-w-md mx-auto">
              எட்டுத்தொகை மற்றும் பத்துப்பாட்டு உள்ளிட்ட ஈராயிரம் ஆண்டுச் பழமையான எழுத்தோவியங்களின் நயமும், அவற்றின் தனிப்பெரும் பண்பாட்டு விழுமியங்களும்.
            </p>
          </div>

          {/* Interactive Library Books Showcase Component */}
          <SangamLiterature />

        </div>
      </section>


      {/* ========================================
          SANGAM ROADMAP TIMELINE SECTION
          ======================================== */}
      <section
        id="kalakkodu"
        className="py-24 bg-gradient-to-br from-[#FFEDD5] via-[#FFFDFB] to-[#E0F2FE] border-t border-stone-100/40 relative"
      >
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-amber-50/30 rounded-full blur-3xl pointer-events-none -translate-y-1/2 -ml-36" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SangamTimeline />
        </div>
      </section>


      {/* ========================================
          INTERACTIVE AI VOICE CHECKER (செம்மொழி AI Feature)
          ======================================== */}
      <section
        id="semmozhi"
        className="py-24 bg-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Central AI interactive pronunciation workshop */}
          <AIPronunciationEvaluator />

        </div>
      </section>





      {/* ========================================
          CALL TO ACTION (CTA) SECTION
          ======================================== */}
      <section
        className="py-20 bg-gradient-to-tr from-brand-dark via-stone-900 to-[#1A1A1A] text-white relative overflow-hidden"
      >
        {/* Concentric grid lines backdrops */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#FFFFFF 1.5px, transparent 1.5px)", backgroundSize: "30px 30px" }} />
        
        {/* Soft amber radial highlight representing the AI torch */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6 md:space-y-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-none">
            தமிழின் ஒலியை உலகிற்கு கொண்டு செல்லுங்கள்
          </h2>

          <p className="text-sm md:text-base text-stone-300 max-w-2xl mx-auto leading-relaxed">
            இன்றே தமிழொலி தளத்துடன் உங்களது தமிழ் உச்சரிப்பு மற்றும் வாசிப்பைப் பதியுங்கள். உங்கள் தமிழ் ஆளுமையை உலகளவில் மேம்படுத்துவதற்கான ஒரு புதிய ஒலியியல் பாரம்பரிய சகாப்தத்தைத் தொடங்குங்கள்.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <a
              href="#semmozhi"
              className="px-8 py-4 rounded-xl bg-brand-gold hover:bg-amber-400 text-brand-dark font-black text-sm transition-all shadow-xl hover:shadow-amber-500/10 active:scale-95"
            >
              இப்போதே தொடங்கு (Record Pronunciation)
            </a>

            <a
              href="#sangam"
              className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm transition-all active:scale-95"
            >
              சங்க இலக்கியம் (Explore Literature)
            </a>
          </div>

          {/* Little credential trust badges */}
          <div className="pt-8 border-t border-white/5 flex flex-wrap justify-center gap-6 text-[10px] text-stone-400 font-sans uppercase tracking-widest">
            <span>✓ 80,000+ தணிக்கை ஒலிகள்</span>
            <span>✓ 100% தூய தமிழ் இலக்கண உரைகள்</span>
            <span>✓ திறந்த கற்றல் தளம்</span>
          </div>

        </div>
      </section>


      {/* ========================================
          CONTACTS SECTIONS (தொடர்புகள்)
          ======================================== */}
      <section
        id="todarpugal"
        className="py-20 bg-white/70 relative border-t border-stone-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Information col */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#9A7B3E] font-sans block">உதவி மையம் (Help Center)</span>
              
              <h3 className="text-3xl font-extrabold text-brand-dark tracking-tight">எங்களைத் தொடர்பு கொள்ள</h3>
              
              <p className="text-xs text-stone-500 leading-relaxed font-sans">
                தமிழொலி தளம் குறித்த விமர்சனங்கள், மொழியியல் கூட்டுப் பங்களிப்புகள் மற்றும் பரிந்துரைகளை எங்களோடு பகிர்ந்து கொள்ளுங்கள். உங்களது கருத்துக்களை உடனுக்குடன் அறிய காத்திருக்கிறோம்.
              </p>

              <div className="space-y-4 pt-4">
                
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-stone-50 text-stone-600 flex items-center justify-center border border-stone-100 shadow-sm">
                    <span className="material-icons-round text-sm">alternate_email</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block font-sans">மின் அஞ்சல் முகவரி</span>
                    <span className="text-xs font-bold text-stone-700 font-sans">அன்பு@தமிழொலி.தமிழ்</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-stone-50 text-stone-600 flex items-center justify-center border border-stone-100 shadow-sm">
                    <span className="material-icons-round text-sm">location_city</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest block font-sans">மொழியியல் தலைமையகம்</span>
                    <span className="text-xs font-bold text-stone-700 font-sans">மதுரை, தமிழ்நாடு, இந்தியா.</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Form submission col */}
            <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-stone-200/60 shadow-xl shadow-stone-100/40 relative">
              <span className="text-xs font-bold text-brand-dark mb-4 block">மின்னஞ்சல் செய்தியனுப்புக:</span>
              
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-extrabold text-stone-400 block uppercase tracking-wider mb-1.5 font-sans">
                    மின்னஞ்சல் முகவரி (Email Address)
                  </label>
                  <input
                    type="email"
                    required
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="பெயர்@மின்அஞ்சல்.com"
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-amber-400 font-sans text-xs bg-[#FFFDF8]/40 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-extrabold text-stone-400 block uppercase tracking-wider mb-1.5 font-sans">
                    கருத்துப் பகிர்வு (Your message)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="தமிழ் உச்சரிப்பு தளம் குறித்த உங்களது அரிய ஆலோசனைகளை எழுதிக்கூறுங்கள்..."
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-amber-400 font-sans text-xs bg-[#FFFDF8]/40 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-brand-dark hover:bg-stone-800 text-brand-gold font-bold text-xs transition-all shadow-md flex items-center justify-center gap-1.5 focus:outline-none active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>மின்னஞ்சல் செய்தியனுப்பு (Submit Contact Form)</span>
                </button>
              </form>

              <AnimatePresence>
                {messageSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center text-center p-6"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                      <span className="material-icons-round text-2xl">done</span>
                    </div>
                    <h4 className="text-base font-bold text-brand-dark">செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!</h4>
                    <p className="text-xs text-stone-500 max-w-xs mt-1.5 leading-relaxed font-sans font-medium">
                      உங்களது நற்செய்தி எமது ஆய்வகத்தைச் சென்றடைந்தது. தமிழாற்றல் மேம்பட விரைவில் உங்களைத் தொடர்பு கொள்கிறோம்.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>


      {/* ========================================
          FOOTER
          ======================================== */}
      <footer className="bg-stone-950 border-t border-stone-900 py-16 text-stone-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Platform Brand details */}
          <div className="space-y-4">
            <a href="#mugappu" className="flex items-center gap-2">
              <span className="text-lg font-black text-stone-100 tracking-tight leading-none">தமிழொலி</span>
              <span className="text-[10px] font-bold text-stone-400 font-sans tracking-widest uppercase block mt-0.5">Tamizholi</span>
            </a>
            <p className="text-xs text-stone-400 leading-relaxed font-sans">
              "செம்மொழியின் ஒலியைப் பாதுகாப்போம்" <br />
              செயற்கை நுண்ணறிவு உதவிகொண்டு தமிழ் மொழியின் தொன்மையான உச்சரிப்பு மரபுகளை கணினி யுகத்திற்கு கடத்திச் சேர்ப்பதற்கான முன்னெடுப்பு.
            </p>
          </div>

          {/* Col 2: Internal Navigation */}
          <div>
            <h5 className="font-bold text-brand-gold uppercase tracking-wider mb-4 text-[10px] font-sans">வழிசெலுத்தல் (Links)</h5>
            <ul className="space-y-2 font-medium">
              <li><a href="#mugappu" className="hover:text-brand-gold transition-colors text-stone-400">முகப்பு (Home)</a></li>
              <li><a href="#sangam" className="hover:text-brand-gold transition-colors text-stone-400">சங்க இலக்கியம் (Literature)</a></li>
              <li><a href="#kalakkodu" className="hover:text-brand-gold transition-colors text-stone-400">இலக்கியக் காலக்கோடு (Timeline)</a></li>
              <li><a href="#semmozhi" className="hover:text-brand-gold transition-colors text-stone-400">ஒலிப்பயிற்சி (Pronunciation)</a></li>
              <li><a href="#todarpugal" className="hover:text-brand-gold transition-colors text-stone-400">தொடர்புகள் (Contact)</a></li>
            </ul>
          </div>

          {/* Col 3: Academic/External partners */}
          <div>
            <h5 className="font-bold text-brand-gold uppercase tracking-wider mb-4 text-[10px] font-sans">இலக்கிய மின்-நூலகங்கள் (Libraries)</h5>
            <ul className="space-y-2 font-medium">
              <li><a href="http://www.projectmadurai.org" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors text-stone-400">மதுரைத் திட்டம்</a></li>
              <li><a href="https://www.tamilvu.org" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors text-stone-400">தமிழ் இணையக் கல்விக் கழகம்</a></li>
              <li><a href="https://ta.wiktionary.org" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors text-stone-400">தமிழ் விக்சனரி சொற்கள்</a></li>
              <li><a href="http://www.tamildigitallibrary.in" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors text-stone-400">தமிழ் மின்னூலகத் திணை</a></li>
            </ul>
          </div>

          {/* Col 4: Localization & Developer credits */}
          <div className="space-y-4">
            <h5 className="font-bold text-brand-gold uppercase tracking-wider mb-4 text-[10px] font-sans">வளமை நிலவரம் (Aesthetics)</h5>
            <p className="text-xs text-stone-400 font-sans leading-relaxed">
              தமிழொலி தளம் 100% பாதுகாப்பானது, எந்தவித விளம்பரங்களும் அற்றது. தமிழ் மொழிக் கல்விக்கான முற்றிலும் தன்னார்வப் படைப்பு.
            </p>
            <div className="flex gap-3">
              {["facebook", "mail", "language", "school"].map((social, i) => (
                <span key={i} className="material-icons-round text-stone-400 hover:text-brand-gold text-lg transition-colors cursor-pointer select-none">
                  {social}
                </span>
              ))}
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 font-sans">
          <span>© 2026 தமிழொலி ஆய்வகம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.</span>

        </div>
      </footer>

      {/* ========================================
          LOGIN MODAL
          ======================================== */}
      <AnimatePresence>
        {loginOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-stone-950/60 backdrop-blur-md"
              onClick={() => setLoginOpen(false)}
            />

            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative z-10 w-full max-w-md"
            >
              <div className="bg-[#FFFDF8] rounded-3xl border border-stone-200/60 shadow-2xl overflow-hidden">
                
                {/* Header gradient strip */}
                <div className="h-2 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500" />

                <div className="p-8">
                  {/* Close button */}
                  <button
                    onClick={() => setLoginOpen(false)}
                    className="absolute top-6 right-6 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 transition-colors cursor-pointer z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* Brand header */}
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-amber-500/20 mb-4">
                      <span className="text-2xl font-black text-white">த</span>
                    </div>
                    <h3 className="text-2xl font-black text-brand-dark tracking-tight">
                      தமிழொலி உள்நுழைவு
                    </h3>
                    <p className="text-xs text-stone-500 mt-1.5 font-sans">
                      Login to your Tamizholi account
                    </p>
                  </div>

                  {/* Login Form */}
                  <form onSubmit={handleLogin} className="space-y-4">
                    {/* Email Field */}
                    <div>
                      <label className="text-[10px] font-extrabold text-stone-400 block uppercase tracking-wider mb-1.5 font-sans">
                        மின்னஞ்சல் (Email)
                      </label>
                      <div className="relative">
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          type="email"
                          value={loginEmail}
                          onChange={(e) => { setLoginEmail(e.target.value); setLoginError(""); }}
                          placeholder="name@example.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 font-sans text-sm bg-white transition-all"
                          autoFocus
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div>
                      <label className="text-[10px] font-extrabold text-stone-400 block uppercase tracking-wider mb-1.5 font-sans">
                        கடவுச்சொல் (Password)
                      </label>
                      <div className="relative">
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          type={showPassword ? "text" : "password"}
                          value={loginPassword}
                          onChange={(e) => { setLoginPassword(e.target.value); setLoginError(""); }}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-11 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 font-sans text-sm bg-white transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Error Message */}
                    <AnimatePresence>
                      {loginError && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="text-xs text-red-600 font-bold bg-red-50 px-3 py-2 rounded-lg border border-red-100"
                        >
                          {loginError}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {/* Forgot Password */}
                    <div className="flex justify-end">
                      <a href="#" className="text-[11px] font-bold text-amber-700 hover:text-amber-900 transition-colors font-sans no-underline">
                        கடவுச்சொல் மறந்தீர்களா?
                      </a>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loginLoading}
                      className={`w-full py-3.5 rounded-xl font-black text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
                        loginLoading
                          ? "bg-stone-300 text-stone-500 cursor-wait"
                          : "bg-[#1A1A1A] hover:bg-stone-800 text-brand-gold active:scale-[0.98] shadow-stone-200"
                      }`}
                    >
                      {loginLoading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-stone-400 border-t-transparent rounded-full"
                          />
                          <span>சரிபார்க்கிறது...</span>
                        </>
                      ) : (
                        <>
                          <LogIn className="w-4 h-4" />
                          <span>உள்நுழை (Login)</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Divider */}
                  <div className="flex items-center gap-3 my-6">
                    <div className="flex-1 h-px bg-stone-200" />
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-sans">அல்லது</span>
                    <div className="flex-1 h-px bg-stone-200" />
                  </div>

                  {/* Sign Up Link */}
                  <div className="text-center">
                    <p className="text-xs text-stone-500 font-sans">
                      புதிய கணக்கு வேண்டுமா?{" "}
                      <button
                        type="button"
                        onClick={switchToSignup}
                        className="font-bold text-amber-700 hover:text-amber-900 transition-colors bg-transparent border-none cursor-pointer p-0 text-xs"
                      >
                        பதிவு செய்க (Sign Up)
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================
          SIGNUP MODAL
          ======================================== */}
      <AnimatePresence>
        {signupOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-stone-950/60 backdrop-blur-md"
              onClick={() => setSignupOpen(false)}
            />

            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="relative z-10 w-full max-w-md"
            >
              <div className="bg-[#FFFDF8] rounded-3xl border border-stone-200/60 shadow-2xl overflow-hidden">
                
                {/* Header gradient strip */}
                <div className="h-2 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500" />

                <div className="p-8">
                  {/* Close button */}
                  <button
                    onClick={() => setSignupOpen(false)}
                    className="absolute top-6 right-6 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 transition-colors cursor-pointer z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* Brand header */}
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/20 mb-4">
                      <UserPlus className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-brand-dark tracking-tight">
                      புதிய கணக்கு தொடங்கு
                    </h3>
                    <p className="text-xs text-stone-500 mt-1.5 font-sans">
                      Create your Tamizholi account
                    </p>
                  </div>

                  {/* Signup Form */}
                  <form onSubmit={handleSignup} className="space-y-3.5">
                    {/* Name Field */}
                    <div>
                      <label className="text-[10px] font-extrabold text-stone-400 block uppercase tracking-wider mb-1.5 font-sans">
                        பெயர் (Name)
                      </label>
                      <div className="relative">
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          value={signupName}
                          onChange={(e) => { setSignupName(e.target.value); setSignupError(""); }}
                          placeholder="உங்கள் பெயர்"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 font-sans text-sm bg-white transition-all"
                          autoFocus
                        />
                      </div>
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="text-[10px] font-extrabold text-stone-400 block uppercase tracking-wider mb-1.5 font-sans">
                        மின்னஞ்சல் (Email)
                      </label>
                      <div className="relative">
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          type="email"
                          value={signupEmail}
                          onChange={(e) => { setSignupEmail(e.target.value); setSignupError(""); }}
                          placeholder="name@example.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 font-sans text-sm bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Password Field */}
                    <div>
                      <label className="text-[10px] font-extrabold text-stone-400 block uppercase tracking-wider mb-1.5 font-sans">
                        கடவுச்சொல் (Password)
                      </label>
                      <div className="relative">
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          type={showSignupPassword ? "text" : "password"}
                          value={signupPassword}
                          onChange={(e) => { setSignupPassword(e.target.value); setSignupError(""); }}
                          placeholder="குறைந்தது 6 எழுத்துகள்"
                          className="w-full pl-10 pr-11 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 font-sans text-sm bg-white transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignupPassword(!showSignupPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors cursor-pointer"
                        >
                          {showSignupPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Confirm Password Field */}
                    <div>
                      <label className="text-[10px] font-extrabold text-stone-400 block uppercase tracking-wider mb-1.5 font-sans">
                        கடவுச்சொல் உறுதிப்படுத்துக (Confirm Password)
                      </label>
                      <div className="relative">
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          type={showSignupPassword ? "text" : "password"}
                          value={signupConfirm}
                          onChange={(e) => { setSignupConfirm(e.target.value); setSignupError(""); }}
                          placeholder="மீண்டும் கடவுச்சொல்"
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 font-sans text-sm bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Error Message */}
                    <AnimatePresence>
                      {signupError && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="text-xs text-red-600 font-bold bg-red-50 px-3 py-2 rounded-lg border border-red-100"
                        >
                          {signupError}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={signupLoading}
                      className={`w-full py-3.5 rounded-xl font-black text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
                        signupLoading
                          ? "bg-stone-300 text-stone-500 cursor-wait"
                          : "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white active:scale-[0.98] shadow-teal-200"
                      }`}
                    >
                      {signupLoading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-stone-400 border-t-transparent rounded-full"
                          />
                          <span>பதிவு செய்கிறது...</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-4 h-4" />
                          <span>பதிவு செய்க (Sign Up)</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Divider */}
                  <div className="flex items-center gap-3 my-6">
                    <div className="flex-1 h-px bg-stone-200" />
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-sans">அல்லது</span>
                    <div className="flex-1 h-px bg-stone-200" />
                  </div>

                  {/* Login Link */}
                  <div className="text-center">
                    <p className="text-xs text-stone-500 font-sans">
                      இம் கணக்கு உள்ளதா?{" "}
                      <button
                        type="button"
                        onClick={switchToLogin}
                        className="font-bold text-amber-700 hover:text-amber-900 transition-colors bg-transparent border-none cursor-pointer p-0 text-xs"
                      >
                        உள்நுழைக (Login)
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
