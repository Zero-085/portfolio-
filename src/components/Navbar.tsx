import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, FileText, Database } from 'lucide-react';
import { usePortfolio } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { personal } = usePortfolio();

  const navLinks = [
    { name: 'Overview', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Certificates', path: '/certificates' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const activeStyle = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 px-3 text-sm font-medium transition-colors duration-200 ${
      isActive 
        ? 'text-amber-500 font-semibold' 
        : 'text-zinc-400 hover:text-zinc-100'
    }`;

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <NavLink to="/" className="flex items-center gap-2.5 group">
            <div className="w-7.5 h-7.5 rounded-lg bg-zinc-900/60 border border-zinc-800 flex items-center justify-center group-hover:border-amber-500 transition-colors">
              <Database className="w-4 h-4 text-amber-500" />
            </div>
            <span className="font-sans text-sm font-bold tracking-wider text-zinc-100 uppercase group-hover:text-amber-500 transition-colors">
              {personal.name}
            </span>
          </NavLink>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavLink key={link.name} to={link.path} className={activeStyle}>
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-amber-500 rounded-full" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Resume Button */}
            <a
              href={personal.portfolioResume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-zinc-800 hover:border-amber-500 hover:bg-amber-500 hover:text-zinc-950 text-zinc-300 transition-all duration-300 shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-zinc-900 bg-zinc-950/95 transition-all">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-zinc-900 text-amber-500 border-l-2 border-amber-500'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4 pb-2 px-3 border-t border-zinc-900">
              <a
                href={personal.portfolioResume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold rounded-lg border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-zinc-950 transition-all duration-300"
              >
                <FileText className="w-4 h-4" />
                Resume
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
