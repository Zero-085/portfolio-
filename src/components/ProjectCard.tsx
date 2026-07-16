import React, { useState } from 'react';
import { FolderGit2, Github, Terminal, ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetails }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="glass-panel flex flex-col h-full rounded-xl overflow-hidden bg-zinc-900/30 border border-zinc-800 hover:border-zinc-700/80 transition-all duration-300 hover:shadow-xl hover:shadow-zinc-950/20 group">
      {/* Project Image or Repository Placeholder */}
      <div className="relative aspect-video w-full bg-zinc-950 border-b border-zinc-800 overflow-hidden flex items-center justify-center">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500"
          />
        ) : (
          /* Clean Repository Placeholder */
          <div className="absolute inset-0 grid-bg flex flex-col justify-between p-4 bg-zinc-950/80">
            {/* Top decorative line */}
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span>Repository // {project.category.toLowerCase().replace(/\s+/g, '_')}</span>
              <span className="text-amber-500/80">STATUS: {project.status.toUpperCase()}</span>
            </div>

            {/* Middle Main Icon & Title */}
            <div className="flex flex-col items-center justify-center gap-2 py-6">
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-amber-500/60 group-hover:text-amber-500 group-hover:border-zinc-700 transition-colors">
                <FolderGit2 className="w-8 h-8" />
              </div>
              <span className="font-mono text-xs text-zinc-400 font-medium">
                {project.github ? project.github.split('/').pop() : project.title.toLowerCase()}
              </span>
            </div>

            {/* Bottom code outline decoration */}
            <div className="flex items-center gap-2 font-mono text-[9px] text-zinc-600">
              <Terminal className="w-3 h-3 text-amber-500/40" />
              <span>bash -c "run_analytics_pipeline"</span>
            </div>
          </div>
        )}

        {/* Category Label Overlay */}
        <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-mono rounded bg-zinc-900/90 border border-zinc-800 text-amber-500 uppercase tracking-wider">
          {project.category}
        </span>
      </div>

      {/* Card Details */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-xl font-bold text-zinc-100 group-hover:text-amber-500 transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-xs text-zinc-500 font-mono mt-1 mb-3">{project.type}</p>
        
        <p className="text-sm text-zinc-400 font-sans line-clamp-3 leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-amber-500/20"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Actions Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-900/80">
          <button
            onClick={onOpenDetails}
            className="flex items-center gap-1 text-xs font-mono font-medium text-amber-500 hover:text-amber-400 transition-colors cursor-pointer"
          >
            VIEW_DETAILS.log
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
