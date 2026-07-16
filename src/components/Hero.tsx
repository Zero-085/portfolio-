import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Github, Database, Filter, Cpu, Server, BarChart3, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { personal, featuredProjects, about } = usePortfolio();
  
  // Pipeline stages configuration
  const stages = [
    { label: 'Dataset', desc: 'Raw transaction & sensor logs', icon: <Database className="w-3.5 h-3.5" /> },
    { label: 'Data Cleaning', desc: 'ETL parsing & outlier filtering', icon: <Filter className="w-3.5 h-3.5" /> },
    { label: 'Feature Engineering', desc: 'Derived aggregates & metric definitions', icon: <Cpu className="w-3.5 h-3.5" /> },
    { label: 'SQL Database', desc: 'Structured analytical storage', icon: <Server className="w-3.5 h-3.5" /> },
    { label: 'Power BI Dashboard', desc: 'Interactive visual workspaces', icon: <BarChart3 className="w-3.5 h-3.5" /> },
    { label: 'Business Insights', desc: 'Operational decisions & forecasts', icon: <TrendingUp className="w-3.5 h-3.5" /> }
  ];

  // State to drive the subtle pipeline pulse highlight
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [stages.length]);

  const skillBadges = ['Python', 'SQL', 'Power BI', 'Pandas', 'FastAPI', 'Google Gemini'];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center py-16 lg:py-24 overflow-hidden bg-zinc-950/10">
      {/* Soft studio lighting gradient backdrops (Faint, blurry) */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-amber-500/[0.015] rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-zinc-400/[0.01] rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Values, Info, Skills, Actions, Stats */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-100 font-sans mb-4">
                {personal.name}
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-zinc-200 leading-snug tracking-tight font-sans max-w-xl">
                Turning raw data into meaningful business insights.
              </p>
            </div>

            {/* Short Introduction */}
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl font-sans">
              {about.bio}
            </p>

            {/* Skill Badges */}
            <div className="space-y-2.5">
              <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Technical Stack</span>
              <div className="flex flex-wrap gap-2">
                {skillBadges.map((badge) => (
                  <span
                    key={badge}
                    className="px-2.5 py-1 rounded-md bg-zinc-900/40 border border-zinc-850 text-zinc-300 text-xs font-mono"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/projects"
                className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-amber-500 text-zinc-950 font-bold text-sm hover:bg-amber-600 transition-all cursor-pointer shadow-md shadow-amber-500/5 hover:shadow-amber-500/10"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={personal.portfolioResume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-800 bg-zinc-900/10 hover:bg-zinc-900/35 hover:text-zinc-100 text-zinc-300 font-semibold text-sm transition-all"
              >
                <FileText className="w-4 h-4 text-zinc-400" />
                Resume
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-800 bg-zinc-900/10 hover:bg-zinc-900/35 hover:text-zinc-100 text-zinc-300 font-semibold text-sm transition-all"
              >
                <Github className="w-4 h-4 text-zinc-400" />
                GitHub
              </a>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-zinc-900/60">
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-semibold mb-1">
                  Featured Projects
                </span>
                <span className="font-sans text-xl font-bold text-zinc-100">
                  {featuredProjects.length}
                </span>
              </div>
              
              <div>
                <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-semibold mb-1">
                  GitHub Repos
                </span>
                <span className="font-sans text-xl font-bold text-zinc-100">
                  {personal.publicRepositories}
                </span>
              </div>

              <div>
                <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-semibold mb-1">
                  DSA Solved
                </span>
                <span className="font-sans text-xl font-bold text-zinc-100">
                  {personal.dsaSolved}
                </span>
              </div>

              <div>
                <span className="block text-[10px] text-zinc-500 uppercase tracking-wider font-semibold mb-1">
                  Certifications
                </span>
                <span className="font-sans text-xl font-bold text-zinc-100">
                  {personal.certificationsCount}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Pipeline Visualization */}
          <div className="lg:col-span-5 relative flex justify-center w-full">
            {/* Soft backdrop lighting behind the pipeline */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-amber-500/[0.012] rounded-full blur-[90px] pointer-events-none z-0" />
            
            {/* Visual Container Panel */}
            <div className="glass-panel rounded-2xl p-6 sm:p-7 border border-zinc-900 bg-zinc-950/20 w-full max-w-sm shadow-2xl relative z-10">
              <div className="mb-6 text-left">
                <h3 className="text-sm font-bold text-zinc-200 tracking-tight">Analytics Pipeline Workflow</h3>
                <p className="text-[10px] text-zinc-500 font-sans mt-0.5 leading-relaxed">
                  Operational workflow for dataset ingestion, transformation, and visualization.
                </p>
              </div>

              <div className="space-y-3 relative">
                {stages.map((stage, index) => {
                  const isActive = activeStage === index;
                  return (
                    <div key={stage.label} className="relative flex flex-col items-center">
                      {/* Node Card */}
                      <div
                        className={`w-full glass-panel rounded-lg p-3 px-4 border flex items-center gap-3.5 bg-zinc-950/20 transition-all duration-500 relative z-10 ${
                          isActive
                            ? 'border-amber-500/80 bg-amber-500/[0.015] shadow-[0_0_15px_rgba(245,158,11,0.03)]'
                            : 'border-zinc-900/60'
                        }`}
                      >
                        {/* Icon */}
                        <div
                          className={`p-1.5 rounded-md border transition-all duration-300 ${
                            isActive
                              ? 'bg-amber-500 text-zinc-950 border-amber-500'
                              : 'bg-zinc-900/40 text-zinc-500 border-zinc-850'
                          }`}
                        >
                          {stage.icon}
                        </div>

                        {/* Info */}
                        <div className="text-left">
                          <h4
                            className={`text-xs font-bold font-sans transition-colors ${
                              isActive ? 'text-amber-500' : 'text-zinc-300'
                            }`}
                          >
                            {stage.label}
                          </h4>
                          <p className="text-[10px] text-zinc-500 font-sans mt-0.5 leading-none">
                            {stage.desc}
                          </p>
                        </div>

                        {/* Active Indicator Pulse dot */}
                        {isActive && (
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping absolute" />
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          </div>
                        )}
                      </div>

                      {/* Connecting path */}
                      {index < stages.length - 1 && (
                        <div className="h-4 w-[1.5px] bg-zinc-900/80 relative">
                          {/* Traveling pulse dot overlay */}
                          {isActive && (
                            <motion.div
                              initial={{ y: -8, opacity: 0 }}
                              animate={{ y: 8, opacity: [0, 1, 1, 0] }}
                              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                              className="absolute left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50"
                            />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
