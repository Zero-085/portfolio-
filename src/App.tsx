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
        <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950">
          {/* CRT Scanline Overlay */}
          <div className="scanline absolute inset-0 pointer-events-none z-40 opacity-[0.03]" />

          {/* Global Navigation */}
          <Navbar />

          {/* Main Routed Page Content */}
          <main className="flex-grow">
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
