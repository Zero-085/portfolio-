import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, AlertCircle, CheckCircle2, Award, FolderGit2 } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface ProjectDetailsModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({ project, isOpen, onClose }) => {
  const [imgError, setImgError] = useState(false);

  // Reset image error state when selected project changes
  useEffect(() => {
    setImgError(false);
  }, [project]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl z-10 font-sans"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors z-20 cursor-pointer"
              aria-label="Close details"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header / Media Banner */}
            <div className="relative aspect-video w-full bg-zinc-950 border-b border-zinc-800 flex items-center justify-center">
              {project.image && !imgError ? (
                <img
                  src={project.image}
                  alt={project.title}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="absolute inset-0 grid-bg flex flex-col items-center justify-center gap-2 p-6 bg-zinc-950/90">
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-amber-500">
                    <FolderGit2 className="w-12 h-12" />
                  </div>
                  <span className="font-mono text-sm text-zinc-400 font-semibold">{project.title}</span>
                  <span className="font-mono text-xs text-zinc-500">Repository Display</span>
                </div>
              )}
              
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="px-2.5 py-1 text-[10px] font-mono rounded bg-zinc-900 border border-zinc-800 text-amber-500 uppercase tracking-wider">
                  {project.category}
                </span>
                <span className="px-2.5 py-1 text-[10px] font-mono rounded bg-zinc-900 border border-zinc-800 text-emerald-500 uppercase tracking-wider">
                  {project.status}
                </span>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="p-6 sm:p-8">
              {/* Project Info */}
              <div className="mb-6">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-100">{project.title}</h3>
                <p className="text-sm text-zinc-400 font-mono mt-1">{project.type}</p>
              </div>

              {/* Description */}
              <p className="text-zinc-300 text-base leading-relaxed mb-8">
                {project.description}
              </p>

              {/* Research sections (Problem vs Solution) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Problem */}
                <div className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-950/40">
                  <div className="flex items-center gap-2 text-red-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
                    <AlertCircle className="w-4.5 h-4.5" />
                    <span>[ system_problem ]</span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed font-sans">{project.problem}</p>
                </div>

                {/* Solution */}
                <div className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-950/40">
                  <div className="flex items-center gap-2 text-emerald-500 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
                    <CheckCircle2 className="w-4.5 h-4.5" />
                    <span>[ system_solution ]</span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed font-sans">{project.solution}</p>
                </div>
              </div>

              {/* Key Learnings */}
              {project.keyLearnings && project.keyLearnings.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 text-amber-500 font-mono text-xs font-semibold uppercase tracking-wider mb-4">
                    <Award className="w-4.5 h-4.5" />
                    <span>[ experimental_findings ]</span>
                  </div>
                  <ul className="space-y-3">
                    {project.keyLearnings.map((learning, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-zinc-300">
                        <span className="font-mono text-amber-500 text-xs mt-0.5 select-none">[0{idx + 1}]</span>
                        <span className="leading-relaxed font-sans">{learning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack */}
              <div className="mb-8">
                <span className="block font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-3">
                  // dependencies_compiled
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-zinc-800">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-100 font-semibold text-sm transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
                
                <button
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-zinc-950 font-semibold text-sm transition-all cursor-pointer"
                >
                  Close Workspace
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
