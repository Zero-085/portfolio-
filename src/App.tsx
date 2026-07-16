import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { Certificates } from './pages/Certificates';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { PortfolioProvider } from './data/portfolioData';

const App: React.FC = () => {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950 relative overflow-x-hidden">
          {/* Subtle laboratory grid overlay */}
          <div className="fixed inset-0 grid-bg opacity-[0.35] pointer-events-none z-0" />
          
          {/* Soft color gradient overlay */}
          <div className="fixed inset-0 bg-gradient-to-tr from-emerald-500/[0.015] via-transparent to-amber-500/[0.015] pointer-events-none z-0" />
          
          {/* Minimal coordinate / clock parameters representing workstation data points */}
          <div className="absolute top-2 right-4 font-mono text-[8px] text-zinc-600 pointer-events-none select-none z-10 hidden lg:block tracking-widest">
            [ REF_CLOCK: 1.048596 // STABLE ]
          </div>
          <div className="absolute bottom-2 left-4 font-mono text-[8px] text-zinc-600 pointer-events-none select-none z-10 hidden lg:block tracking-widest">
            [ LOC_NODE: 35.6997 N // 139.7715 E ]
          </div>

          {/* CRT Scanline Overlay - set to extremely low opacity for minimal glow */}
          <div className="scanline absolute inset-0 pointer-events-none z-40 opacity-[0.01]" />

          {/* Global Navigation */}
          <Navbar />

          {/* Main Routed Page Content */}
          <main className="flex-grow z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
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
    </PortfolioProvider>
  );
};

export default App;
