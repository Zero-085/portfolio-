import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, AlertCircle, CheckCircle2, Award, FolderGit2, ShieldCheck } from 'lucide-react';
import { usePortfolio } from '../data/portfolioData';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';

// Convert a title into a routing-friendly slug
const getProjectSlug = (title: string): string => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
};

export const ProjectDetails: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { featuredProjects } = usePortfolio();
  const [imgError, setImgError] = useState(false);

  // Find matching project
  const project = featuredProjects.find(p => getProjectSlug(p.title) === projectId);

  // Reset image error state when path changes
  useEffect(() => {
    setImgError(false);
  }, [projectId]);

  // Scroll to top of the page when loaded
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center min-h-[60vh] flex flex-col items-center justify-center font-sans">
        <AlertCircle className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-zinc-350">Project Not Found</h3>
        <p className="text-zinc-550 text-xs mt-1 mb-6 font-mono">
          404_slug_unresolved
        </p>
        <Link to="/projects">
          <Button variant="primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Projects Archive
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 font-sans text-left">
      
      {/* Back button */}
      <div className="mb-8">
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-amber-500 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Projects
        </Link>
      </div>

      <SectionTitle
        title={project.title}
        subtitle={project.type}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-8">
        
        {/* LEFT COLUMN: Media Showcase, Description, Problem, Solution, Key Learnings (2/3 width) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Main Media Showcase Screenshot */}
          <div className="glass-panel rounded-xl overflow-hidden bg-zinc-950/80 border border-zinc-900 flex items-center justify-center relative aspect-video w-full shadow-2xl">
            {project.image && !imgError ? (
              <img
                src={project.image}
                alt={project.title}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 grid-bg flex flex-col items-center justify-center gap-2 p-6 bg-zinc-950/90">
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-850 text-zinc-650">
                  <FolderGit2 className="w-12 h-12" />
                </div>
                <span className="text-sm text-zinc-400 font-sans font-bold">{project.title}</span>
                <span className="text-xs text-zinc-550 font-mono">screenshot_pending</span>
              </div>
            )}
            
            <div className="absolute bottom-4 left-4 flex gap-2">
              <span className="px-2.5 py-1 text-[10px] font-sans font-bold rounded bg-zinc-950 border border-zinc-900 text-amber-500 uppercase tracking-wider">
                {project.category}
              </span>
              <span className="px-2.5 py-1 text-[10px] font-sans font-bold rounded bg-zinc-950 border border-zinc-900 text-emerald-500 uppercase tracking-wider">
                {project.status}
              </span>
            </div>
          </div>

          {/* Overview & Case Study Body */}
          <div className="glass-panel p-6 sm:p-8 rounded-xl border border-zinc-900 bg-zinc-900/10">
            <h3 className="text-[10px] font-sans font-bold uppercase text-amber-500 tracking-wider mb-3">
              Project Overview
            </h3>
            <p className="text-zinc-300 text-base leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Problem & Solution Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Problem Statement */}
            <div className="glass-panel p-5 rounded-xl border border-zinc-900 bg-zinc-950/20">
              <div className="flex items-center gap-2 text-zinc-300 text-[10px] font-bold uppercase tracking-wider mb-3">
                <AlertCircle className="w-4 h-4 text-amber-500/80" />
                <span>Problem Statement</span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed font-sans">{project.problem}</p>
            </div>

            {/* Solution Description */}
            <div className="glass-panel p-5 rounded-xl border border-zinc-900 bg-zinc-950/20">
              <div className="flex items-center gap-2 text-zinc-300 text-[10px] font-bold uppercase tracking-wider mb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-500/80" />
                <span>Analytical Solution</span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed font-sans">{project.solution}</p>
            </div>
          </div>

          {/* Key Findings / Learnings */}
          {project.keyLearnings && project.keyLearnings.length > 0 && (
            <div className="glass-panel p-6 sm:p-8 rounded-xl border border-zinc-900 bg-zinc-900/10">
              <div className="flex items-center gap-2 text-zinc-300 font-sans text-xs font-bold uppercase tracking-wider mb-5">
                <Award className="w-4.5 h-4.5 text-amber-500" />
                <span>Key Takeaways & Deliverables</span>
              </div>
              
              <ul className="space-y-4">
                {project.keyLearnings.map((learning, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-zinc-300">
                    <span className="font-semibold text-amber-500 text-sm mt-0.5 select-none">{idx + 1}.</span>
                    <span className="leading-relaxed font-sans">{learning}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Repository specs, stack list, link (1/3 width) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Metadata Dossier Ledger */}
          <div className="glass-panel p-6 rounded-xl border border-zinc-900 bg-zinc-900/30">
            <h4 className="text-[10px] font-sans font-bold uppercase text-amber-500 tracking-wider mb-5">
              Project Details
            </h4>

            <div className="space-y-4">
              <div className="flex items-start gap-3 border-b border-zinc-900 pb-3">
                <div>
                  <span className="block text-[9px] text-zinc-500 font-sans uppercase font-bold tracking-wider mb-0.5">Category</span>
                  <span className="text-sm font-semibold text-zinc-300 font-sans">{project.category}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b border-zinc-900 pb-3">
                <div>
                  <span className="block text-[9px] text-zinc-500 font-sans uppercase font-bold tracking-wider mb-0.5">Status</span>
                  <span className="text-sm font-semibold text-emerald-500 uppercase flex items-center gap-1.5 mt-0.5 font-sans">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {project.status}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="glass-panel p-6 rounded-xl border border-zinc-900 bg-zinc-900/30">
            <span className="block font-sans text-[9px] text-zinc-500 uppercase tracking-widest font-bold mb-4">
              Technologies Used
            </span>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1.5 rounded bg-zinc-950 border border-zinc-900 text-zinc-400 font-mono text-[10px]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Code Repository Action Link */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button
                variant="primary"
                className="w-full flex items-center justify-center gap-2 py-3"
              >
                <Github className="w-4 h-4" />
                <span>View GitHub Repository</span>
              </Button>
            </a>
          )}
        </div>

      </div>
    </div>
  );
};
