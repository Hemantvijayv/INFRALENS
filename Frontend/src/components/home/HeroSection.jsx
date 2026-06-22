import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { Link, useNavigate } from "react-router-dom";
import { useProjects } from "../../context/ProjectContext"; // 👈 Sahi Relative Import Path

const HeroSection = ({darkMode,setDarkMode}) => {

  
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentAdmin, logout } = useProjects(); // 👈 State aur Logout handler nikala
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    alert("Logged out successfully!");
    setMenuOpen(false); 
    navigate("/"); 
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://akm-img-a-in.tosshub.com/aajtak/images/story/201509/shake_hand_s_650_091015064917.jpg')",
      }}
    >
      {/* LIGHT OVERLAY */}
      <div className="absolute inset-0 bg-black/10  dark:bg-black/40"></div>

      {/* CONTENT WRAPPER */}
      <div className="relative z-10 text-white">

        {/* HEADER */}
        <header className="absolute inset-x-0 top-0 z-50">
          <nav className="flex items-center justify-between p-6 lg:px-8">
            
            <div className="flex lg:flex-1">
              <Link to="/">
                <img
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg"
                  alt="Logo"
                  className="h-8"
                />
              </Link>
            </div>



            <div className="lg:hidden">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 bg-white/10 text-white rounded-xl border border-white/20 backdrop-blur-sm active:scale-90"
              >
                {darkMode ? (
                  <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                  </svg>
                )}
              </button>
              <button onClick={() => setMenuOpen(true)} className="text-2xl">
                ☰
              </button>
            </div>

            {/* 🖥️ DESKTOP NAVIGATION */}
            <div className="hidden lg:flex gap-x-12 font-bold text-2xl ">
              <Link to="/" className="hover:text-black">Home</Link>
              <Link to="/projects" className="hover:text-black">Projects</Link>
              {/* 💡 FIX: About ki jagah Alerts joda aur App.jsx wale dynamic path pr bheja */}
              <Link to="/user-alerts" className="hover:text-black">Alerts</Link>
            </div>

            {/* 🖥️ DESKTOP DYNAMIC AUTH BUTTON (WITH FULLNAME FALLBACK) */}
            <div className="hidden lg:flex lg:flex-1 justify-end font-bold text-lg">
              {currentAdmin ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm bg-white/20 px-3 py-1 rounded-full text-black">
                    Hi, {
                      (currentAdmin.name || currentAdmin.username || currentAdmin.displayName || "User")
                        .split(" ")[0]
                    } ({currentAdmin.role || "user"})
                  </span>
                  <button 
                    onClick={handleLogout} 
                    className="hover:text-red-400 border border-white/40 px-4 py-1.5 rounded-lg text-sm bg-black/30 transition-all"
                  >
                    Logout ⎋
                  </button>
                </div>
              ) : (
                <Link to="/login" className="hover:bg-black/50 border border-white/20 px-4 py-1.5 rounded-lg transition-all">
                  Log in →
                </Link>
              )}
              
             {/* 🔮 CUSTOM INLINE SUN/MOON THEME SWITCHER */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 ml-4 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/20 backdrop-blur-sm transition-all duration-300 shadow-sm active:scale-90 cursor-pointer flex items-center justify-center shrink-0"
                aria-label="Toggle Theme"
              >
                {darkMode ? (
                  <svg className="w-5 h-5 text-amber-400 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                  </svg>
                )}
              </button>



            </div>
          </nav>

          {/* 📱 MOBILE MENU (WITH FULLNAME FALLBACK) */}
          {menuOpen && (
            <div className="fixed inset-0 bg-black text-white z-50 p-6 animate-fadeIn">
              <div className="flex justify-between items-center">
                <img
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg"
                  className="h-8"
                  alt=""
                />
                <button onClick={() => setMenuOpen(false)} className="text-xl">✕</button>
              </div>

              <div className="mt-10 space-y-6 text-lg font-bold ">
                <Link to="/" onClick={() => setMenuOpen(false)} className="block">Home</Link>
                <Link to="/projects" onClick={() => setMenuOpen(false)} className="block">Projects</Link>
                {/* 💡 FIX: Mobile menu me bhi About ki jagah /user-alerts kiya */}
                <Link to="/user-alerts" onClick={() => setMenuOpen(false)} className="block">Alerts</Link>
                
                {currentAdmin ? (
                  <div className="pt-4 border-t border-gray-800 space-y-4">
                    <p className="text-sm font-normal text-gray-400">
                      Logged in as: {currentAdmin.name || currentAdmin.username || currentAdmin.displayName || "User"}
                    </p>
                    <button 
                      onClick={handleLogout} 
                      className="block w-full text-left text-red-400 font-bold"
                    >
                      Logout ⎋
                    </button>
                  </div>
                ) : (
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="block text-blue-400">
                    Log in →
                  </Link>
                )}
              </div>
            </div>
          )}
        </header>

        {/* HERO SECTION CONTENT */}
        <div className="relative isolate px-6 lg:px-8">
          <div className="min-h-screen flex flex-col justify-center items-center text-center pt-20">
            
            <h1 className="text-5xl font-extrabold sm:text-6xl leading-tight h-[150px] sm:h-[auto]">
              <Typewriter
                words={[
                  "Know What’s Being Built Around You",
                  "Clarity in Construction. Transparency in Action",
                  "Track Government Projects in Real-Time"
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={40}
                delaySpeed={1500}
              />
            </h1>

            <p className="mt-6 text-lg font-semibold text-gray-200 max-w-xl">
              Stay updated with project progress, costs, timelines, and traffic alerts. Get notified when work starts near you.
            </p>

            <div className="mt-10 flex gap-6">
              {/* 🚀 FIX: Projects page pr redirect karega */}
              <button onClick={() => navigate('/projects')} className="bg-purple-600 cursor-pointer px-6 py-3 rounded-md hover:bg-purple-700 text-white font-semibold transition">
                View Projects
              </button>

              {/* 🚀 FIX: Get updates seedha user-alerts page pr le jayega */}
              <button onClick={() => navigate('/user-alerts')} className="border border-white px-6 py-3 rounded-md cursor-pointer hover:bg-white hover:text-black text-white font-semibold transition">
                Get Alerts →
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default HeroSection;