import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderGit2, Github, ArrowRight } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
}

// Convert a title into a routing-friendly slug
const getProjectSlug = (title: string): string => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [imgError, setImgError] = useState(false);
  const projectSlug = getProjectSlug(project.title);

  return (
    <div className="glass-panel flex flex-col h-full rounded-xl overflow-hidden bg-zinc-900/10 border border-zinc-900/80 hover:border-zinc-800 hover:-translate-y-0.5 transition-all duration-300 hover:shadow-xl hover:shadow-zinc-950/40 group">
      
      {/* Project Image Showcase (Top Element) */}
      <div className="relative aspect-[16/10] w-full bg-zinc-950/80 border-b border-zinc-900 overflow-hidden flex items-center justify-center">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top group-hover:scale-[1.025] transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 grid-bg flex flex-col justify-between p-4 bg-zinc-950/80">
            <div className="flex items-center justify-between text-[9px] text-zinc-550 font-mono">
              <span>{project.category}</span>
            </div>

            <div className="flex flex-col items-center justify-center gap-1.5 py-4">
              <div className="p-2.5 rounded-lg bg-zinc-900/30 border border-zinc-850 text-zinc-600 group-hover:text-amber-500 group-hover:border-zinc-800 transition-colors">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-zinc-500 font-mono">
                {project.github ? project.github.split('/').pop() : project.title.toLowerCase()}
              </span>
            </div>

            <div className="text-[8px] text-zinc-600 font-mono">
              // screenshot_pending
            </div>
          </div>
        )}

        {/* Category Overlay Badge */}
        <span className="absolute top-3 left-3 px-2 py-0.5 text-[9px] font-semibold rounded bg-zinc-950/90 border border-zinc-900 text-zinc-400 uppercase tracking-wider">
          {project.category}
        </span>
      </div>

      {/* Case Study Card Details */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 text-left">
        <div className="mb-2">
          <h3 className="text-lg font-bold tracking-tight text-zinc-150 group-hover:text-amber-500 transition-colors duration-200 font-sans">
            {project.title}
          </h3>
          <p className="text-[10px] text-zinc-500 font-sans mt-0.5 tracking-wide uppercase font-medium">{project.type}</p>
        </div>
        
        <div className="h-[1px] bg-zinc-900/60 my-3.5" />

        {/* Dynamic description / One-sentence Overview */}
        <p className="text-zinc-300 text-sm font-sans leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Problem Statement */}
        <div className="flex-1 mb-5">
          <span className="block text-[9px] text-zinc-500 uppercase tracking-widest font-semibold mb-1">
            Problem Statement
          </span>
          <p className="text-xs text-zinc-400 font-sans leading-relaxed">
            {project.problem}
          </p>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5 pt-3.5 border-t border-zinc-900/40">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-[9px] font-mono bg-zinc-950 border border-zinc-900 text-zinc-405"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action Row */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-900/40">
          <Link
            to={`/projects/${projectSlug}`}
            className="flex items-center gap-1.5 text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors cursor-pointer group/btn"
          >
            <span>Explore Project</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase tracking-wider font-semibold">Repository</span>
            </a>
          )}
        </div>
      </div>

    </div>
  );
};
