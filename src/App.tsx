import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { ProjectDetails } from './pages/ProjectDetails';
import { Certificates } from './pages/Certificates';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { PortfolioProvider } from './data/portfolioData';

const AppContent: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950 relative overflow-x-hidden">
        {/* Invisible Film Grain Texture */}
        <div className="noise-overlay" />

        {/* Blueprint Canvas Background System */}
        <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden">
          {/* Fine engineering blueprint grid (2.5% opacity) */}
          <div className="absolute inset-0 grid-bg opacity-[0.025]" />
          
          {/* Blueprint CAD guides & markings (Faint, Vercel/CAD style) */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.025] stroke-zinc-100 fill-none" xmlns="http://www.w3.org/2000/svg">
            {/* Geometric guide lines */}
            <line x1="12%" y1="0" x2="12%" y2="100%" strokeWidth="0.5" strokeDasharray="3 3" />
            <line x1="88%" y1="0" x2="88%" y2="100%" strokeWidth="0.5" strokeDasharray="3 3" />
            <line x1="0" y1="18%" x2="100%" y2="18%" strokeWidth="0.5" />
            <line x1="0" y1="82%" x2="100%" y2="82%" strokeWidth="0.5" strokeDasharray="6 6" />
            
            {/* Tiny node intersections */}
            <circle cx="12%" cy="18%" r="2" className="stroke-zinc-100/50 fill-zinc-950" strokeWidth="0.75" />
            <circle cx="88%" cy="18%" r="2" className="stroke-zinc-100/50 fill-zinc-950" strokeWidth="0.75" />
            <circle cx="88%" cy="82%" r="2" className="stroke-zinc-100/50 fill-zinc-950" strokeWidth="0.75" />
            <circle cx="12%" cy="82%" r="2" className="stroke-zinc-100/50 fill-zinc-950" strokeWidth="0.75" />

            {/* Alignment ticks near page edges only */}
            {/* Top-left tick */}
            <path d="M 24 36 L 40 36 M 32 28 L 32 44" strokeWidth="0.5" />
            {/* Top-right tick */}
            <path d="M 98% 36 L 96% 36 M 97% 28 L 97% 44" strokeWidth="0.5" />
            
            {/* Slowly traveling amber pulses */}
            {/* 1. Horizontal pulse traveling along y=18% every 7 seconds */}
            <circle cy="18%" r="1.5" fill="#f59e0b" opacity="0.6">
              <animate
                attributeName="cx"
                from="0%"
                to="100%"
                dur="7s"
                repeatCount="indefinite"
              />
            </circle>

            {/* 2. Vertical pulse traveling along x=12% every 9 seconds */}
            <circle cx="12%" r="1.5" fill="#f59e0b" opacity="0.6">
              <animate
                attributeName="cy"
                from="0%"
                to="100%"
                dur="9s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
          
          {/* Faint coordinates markers near edges only */}
          <div className="absolute top-[18.5%] left-[12.5%] font-mono text-[7px] text-zinc-700/20 tracking-wider">
            COORD_X // 0.1200
          </div>
          <div className="absolute top-[18.5%] right-[12.5%] font-mono text-[7px] text-zinc-700/20 tracking-wider">
            COORD_X // 0.8800
          </div>
        </div>
        
        {/* Soft radial color gradient overlay */}
        <div className="fixed inset-0 bg-gradient-to-tr from-amber-500/[0.005] via-transparent to-zinc-900/[0.005] pointer-events-none z-0" />

        {/* Global Navigation */}
        <Navbar />

        {/* Main Routed Page Content */}
        <main className="flex-grow z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:projectId" element={<ProjectDetails />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} /> {/* Fallback route */}
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
};

const App: React.FC = () => {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  );
};

export default App;
