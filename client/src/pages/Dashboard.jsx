import React from 'react';
import { ArrowRight, BookOpen, Home, Info } from 'lucide-react';
import { Link } from "react-router-dom";


// INSTRUCTION: Replace this URL with the path to your saved image
// Example: import backgroundImage from './assets/dashboard-bg.jpg';
// For now, I am using a placeholder that matches your theme.
const backgroundImage = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"; 

const Dashboard = () => {
  return (
    <div className="min-h-screen w-full relative overflow-hidden font-sans">
      
      {/* --- Background Image Section --- */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* --- Top Navigation Bar --- */}
      <nav className="relative z-10 w-full px-8 py-6 flex justify-between items-center text-white">
        {/* Logo / Brand Name */}
        <div className="text-2xl font-bold tracking-wider cursor-pointer">
          CAREER<span className="text-blue-400">GUIDE</span>
        </div>

        {/* Horizontal Menu Box */}
        <div className="hidden md:flex items-center space-x-8 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/20 shadow-lg">

          <Link
            to="/career-chatbot"
            className="flex items-center space-x-2 hover:text-blue-300 transition-colors duration-300"
          >
            <Home size={18} />
            <span>Home</span>
          </Link>

          <Link
            to="/about-courses"
            className="flex items-center space-x-2 hover:text-blue-300 transition-colors duration-300"
          >
            <Info size={18} />
            <span>About Courses</span>
          </Link>

        </div>

        {/* Login / Sign Up (Optional Placeholder) */}
      </nav>

      {/* --- Main Hero Content --- */}
      <main className="relative z-10 flex flex-col items-center justify-center h-[calc(100vh-100px)] text-center px-4">
        
        {/* Inspirational Quote */}
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
            "The best way to predict <br />
            the future is to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">create it</span>."
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Empowering students with the right guidance to build the career of their dreams.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button className="group bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-blue-50 transition-all duration-300 shadow-xl transform hover:-translate-y-1">
              Start Your Journey
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="px-8 py-4 rounded-full font-bold text-lg text-white border-2 border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all duration-300">
              Explore Career Paths
            </button>
          </div>
        </div>

      </main>

      {/* --- Footer / Students Illustration (Simulated) --- */}
      {/* This section represents the "students developing" concept visually at the bottom */}
      <div className="absolute bottom-0 w-full z-10 h-32 bg-gradient-to-t from-black/80 to-transparent flex justify-center items-end pb-6">
        <p className="text-gray-400 text-sm">
          Trusted by 10,000+ students worldwide
        </p>
      </div>

    </div>
  );
};

export default Dashboard;