import React, { useState } from 'react';
import { FolderGit2, Github, Terminal, ArrowRight } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: () => void;
}

// Derive meaningful Experiment IDs dynamically based on project title
const getExperimentId = (title: string): string => {
  const t = title.toLowerCase();
  if (t.includes('finpulse')) return 'FIN-001';
  if (t.includes('insightpilot')) return 'INS-002';
  if (t.includes('screensense')) return 'SCR-003';
  if (t.includes('superstore')) return 'SUP-004';
  
  // Dynamic fallback prefix (first 3 letters) + 999
  const clean = title.replace(/[^a-zA-Z]/g, '').substring(0, 3).toUpperCase();
  return `${clean.padEnd(3, 'X')}-999`;
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetails }) => {
  const [imgError, setImgError] = useState(false);
  const experimentId = getExperimentId(project.title);

  return (
    <div className="glass-panel flex flex-col h-full rounded-xl overflow-hidden bg-zinc-900/10 border border-zinc-900/80 hover:border-zinc-800 transition-all duration-300 hover:shadow-lg hover:shadow-zinc-950/40 group">
      {/* Dossier Header (Mono Metadata Logs) */}
      <div className="px-5 py-3.5 border-b border-zinc-900/80 bg-zinc-950/40 flex items-center justify-between font-mono text-[10px] text-zinc-500 tracking-wider">
        <span className="flex items-center gap-1.5 font-semibold text-amber-500/80">
          ID // {experimentId}
        </span>
        <span className="uppercase text-zinc-400">
          STATUS: {project.status}
        </span>
      </div>

      {/* Project Image or Repository Placeholder */}
      <div className="relative aspect-video w-full bg-zinc-950/80 border-b border-zinc-900/60 overflow-hidden flex items-center justify-center">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 grid-bg flex flex-col justify-between p-4 bg-zinc-950/85">
            <div className="flex items-center justify-between font-mono text-[9px] text-zinc-600">
              <span>Repository // {project.category.toLowerCase().replace(/\s+/g, '_')}</span>
            </div>

            <div className="flex flex-col items-center justify-center gap-1.5 py-4">
              <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-850 text-zinc-500 group-hover:text-amber-500 group-hover:border-zinc-800 transition-colors">
                <FolderGit2 className="w-6 h-6" />
              </div>
              <span className="font-mono text-[10px] text-zinc-500">
                {project.github ? project.github.split('/').pop() : project.title.toLowerCase()}
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[8px] text-zinc-700">
              <Terminal className="w-2.5 h-2.5" />
              <span>pipeline_pending_media</span>
            </div>
          </div>
        )}

        {/* Category Badge overlay */}
        <span className="absolute top-3 left-3 px-2 py-0.5 text-[9px] font-mono rounded bg-zinc-950/90 border border-zinc-900 text-zinc-400 uppercase tracking-wider">
          {project.category}
        </span>
      </div>

      {/* Dossier Card Details */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <h3 className="text-xl font-bold tracking-tight text-zinc-100 group-hover:text-amber-500 transition-colors duration-200 font-sans">
          {project.title}
        </h3>
        <p className="text-[10px] text-zinc-500 font-mono mt-0.5 mb-4">{project.type}</p>
        
        {/* Research Question (Displays Problem statement) */}
        <div className="flex-1 mb-5">
          <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-wider mb-1.5">
            // Research Question
          </span>
          <p className="text-sm text-zinc-400 font-sans leading-relaxed line-clamp-4">
            {project.problem}
          </p>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-zinc-950">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-950/80 border border-zinc-900 text-zinc-400"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Actions Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-950">
          <button
            onClick={onOpenDetails}
            className="flex items-center gap-1 text-xs font-semibold text-amber-500 hover:text-amber-400 transition-colors cursor-pointer group/btn"
          >
            <span>View Experiment</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px]">REPOS</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
