import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github, FolderGit2 } from 'lucide-react';
import { Hero } from '../components/Hero';
import { SectionTitle } from '../components/SectionTitle';
import { ProjectCard } from '../components/ProjectCard';
import { Skills } from '../components/Skills';
import { Button } from '../components/Button';
import { usePortfolio } from '../data/portfolioData';

// Convert a title into a routing-friendly slug
const getProjectSlug = (title: string): string => {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
};

export const Home: React.FC = () => {
  const { featuredProjects } = usePortfolio();
  const [flagshipImgError, setFlagshipImgError] = useState(false);

  // Extract flagship project (FinPulse)
  const flagshipProject = featuredProjects.find(
    (p) => p.title.toLowerCase().includes('finpulse')
  );

  // Filter out FinPulse to display others in the grid
  const otherProjects = featuredProjects.filter(
    (p) => !p.title.toLowerCase().includes('finpulse')
  );

  return (
    <div className="pb-16 font-sans">
      {/* Hero Section */}
      <Hero />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 mt-12">
        
        {/* Curated Projects Showcase Section */}
        <section id="featured-projects" className="scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionTitle 
              title="Featured Projects" 
              subtitle="End-to-end data pipelines, analytics systems, and interactive business intelligence dashboards."
            />
            <div className="shrink-0 mb-12">
              <Link to="/projects">
                <Button variant="outline" size="sm" className="w-full sm:w-auto">
                  View All Projects
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="space-y-10">
            {/* Flagship Project Case Study */}
            {flagshipProject && (
              <div className="glass-panel rounded-xl border border-zinc-900 bg-zinc-900/10 overflow-hidden shadow-2xl group hover:-translate-y-0.5 transition-all duration-300 hover:border-zinc-800">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  
                  {/* Left Side: Prominent Screenshot (Dominating the layout - 66.6% width) */}
                  <div className="lg:col-span-8 relative aspect-video lg:aspect-auto min-h-[340px] lg:h-[480px] bg-zinc-950 border-b lg:border-b-0 lg:border-r border-zinc-900/80 overflow-hidden flex items-center justify-center">
                    {flagshipProject.image && !flagshipImgError ? (
                      <img
                        src={flagshipProject.image}
                        alt={flagshipProject.title}
                        onError={() => setFlagshipImgError(true)}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.01] transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 grid-bg flex flex-col justify-between p-5 bg-zinc-950/90">
                        <span className="text-[10px] text-zinc-550 font-mono">{flagshipProject.category}</span>
                        <div className="flex flex-col items-center gap-2">
                          <FolderGit2 className="w-10 h-10 text-zinc-700" />
                          <span className="text-xs text-zinc-500 font-mono">{flagshipProject.title.toLowerCase()}</span>
                        </div>
                        <span className="text-[8px] text-zinc-700 font-mono">// media_pending</span>
                      </div>
                    )}
                    <span className="absolute top-4 left-4 px-2.5 py-1 text-[9px] font-sans font-bold rounded bg-zinc-950/90 border border-zinc-900 text-amber-500 uppercase tracking-wider">
                      {flagshipProject.category}
                    </span>
                  </div>

                  {/* Right Side: Case Study Content (33.3% width) */}
                  <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between text-left">
                    <div className="space-y-5">
                      {/* Premium Label above title */}
                      <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest block">
                        Featured Project
                      </span>

                      <div>
                        <h3 className="text-2xl font-extrabold text-zinc-100 font-sans tracking-tight">
                          {flagshipProject.title}
                        </h3>
                        <p className="text-[10px] text-zinc-500 font-sans mt-0.5 tracking-wider uppercase font-semibold">
                          {flagshipProject.type}
                        </p>
                      </div>

                      <div className="h-[1px] bg-zinc-900/60" />

                      <p className="text-zinc-350 text-sm leading-relaxed font-sans">
                        {flagshipProject.description}
                      </p>

                      {/* Problem Statement */}
                      <div className="space-y-1">
                        <span className="block text-[9px] text-zinc-500 uppercase tracking-widest font-semibold">
                          Problem Statement
                        </span>
                        <p className="text-zinc-400 text-xs leading-relaxed font-sans">
                          {flagshipProject.problem}
                        </p>
                      </div>

                      {/* Tech Stack */}
                      <div className="space-y-1.5 pt-2 border-t border-zinc-900/40">
                        <span className="block text-[9px] text-zinc-500 uppercase tracking-widest font-semibold">
                          Technologies Used
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {flagshipProject.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded text-[9px] font-mono bg-zinc-950 border border-zinc-900 text-zinc-400"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-6 border-t border-zinc-900/40 mt-6 lg:mt-0">
                      <Link
                        to={`/projects/${getProjectSlug(flagshipProject.title)}`}
                        className="flex items-center gap-1.5 text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors group/btn cursor-pointer"
                      >
                        <span>Explore Project</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                      </Link>

                      {flagshipProject.github && (
                        <a
                          href={flagshipProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-350 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          <span className="font-sans text-[10px] uppercase tracking-wider font-semibold">Repository</span>
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* Grid of other projects */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="scroll-mt-20">
          <SectionTitle 
            title="Technical Skills" 
            subtitle="My stack is customized for cleaning, modeling, and telling stories through datasets."
          />
          <Skills />
        </section>

        {/* Interactive CTA to Contact */}
        <section className="glass-panel rounded-xl p-8 border border-zinc-900 bg-zinc-900/10 text-center relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none" />
          <h3 className="text-2xl font-bold text-zinc-100 mb-3 font-sans">
            Interested in collaborating on a data project?
          </h3>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto font-sans leading-relaxed mb-6">
            Let's translate your complex datasets into clear, interactive dashboards and visual stories.
          </p>
          <Link to="/contact">
            <Button variant="primary">
              Get in Touch
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </section>
      </div>
    </div>
  );
};
