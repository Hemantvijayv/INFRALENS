import React, { useState, useEffect } from 'react'
import HeroSection from '../components/home/HeroSection'
import Feature from '../components/home/Feature'
import Stats from '../components/home/Stats'
import Vision from '../components/home/Vision'
import Footer from '../components/home/Footer'

const Home = () => {
  // 🌓 Dark mode state management
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  // Toggle handlers
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="relative min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
      
      {/* 🚀 Passing state down ONLY to HeroSection for the navbar inline button */}
      <HeroSection darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <Feature />
      <Stats />
      <Vision />
      <Footer />
      
    </div>
  )
}

export default Home