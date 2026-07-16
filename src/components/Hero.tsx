import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Database, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { personal } = usePortfolio();

  return (
    <section className="relative min-h-[75vh] flex items-center justify-center py-16 overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 text-center z-10">
        {/* Terminal Query Indicator */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/60 font-mono text-xs text-amber-500 mb-6"
        >
          <Database className="w-3.5 h-3.5" />
          <span>init_session // db_connected</span>
        </motion.div>

        {/* Name */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-100 font-sans mb-4"
        >
          {personal.name}
        </motion.h1>

        {/* Title */}
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-3xl font-semibold text-amber-500 font-mono mb-6"
        >
          &gt; {personal.title}
        </motion.h2>

        {/* Tagline */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-sans leading-relaxed mb-10"
        >
          {personal.tagline}
        </motion.p>

        {/* Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/projects"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-lg bg-amber-500 text-zinc-950 font-semibold text-sm hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/10 cursor-pointer"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-300 font-semibold text-sm hover:text-zinc-100 hover:bg-zinc-900 transition-all cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            Get in Touch
          </Link>

          <a
            href={personal.portfolioResume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-lg border border-amber-500/20 text-amber-500 font-mono text-xs hover:bg-amber-500/5 transition-all"
          >
            <FileText className="w-4 h-4" />
            CV_MISHRA.pdf
          </a>
        </motion.div>
      </div>
    </section>
  );
};
