import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, AlertCircle } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailsModal } from '../components/ProjectDetailsModal';
import { usePortfolio } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const { featuredProjects } = usePortfolio();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Compute unique categories dynamically
  const categories = useMemo(() => {
    const unique = new Set(featuredProjects.map((p) => p.category));
    return ['All', ...Array.from(unique)];
  }, [featuredProjects]);

  // Filter projects by category and search query
  const filteredProjects = useMemo(() => {
    return featuredProjects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        project.title.toLowerCase().includes(searchLower) ||
        project.description.toLowerCase().includes(searchLower) ||
        project.tech.some(t => t.toLowerCase().includes(searchLower));
        
      return matchesCategory && matchesSearch;
    });
  }, [featuredProjects, activeCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <SectionTitle
        title="Research Experiments"
        subtitle="Explore my interactive dashboards, ETL data pipelines, behavior metrics analysis, and AI analytics workflows."
      />

      {/* Filters & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search experiments by title, tech, or bio..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-zinc-800 bg-zinc-950/50 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors font-sans"
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <SlidersHorizontal className="w-4 h-4 text-zinc-500 shrink-0 hidden sm:block" />
          <div className="flex items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-amber-500 border-amber-500 text-zinc-950 font-bold'
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onOpenDetails={() => setSelectedProject(project)}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="glass-panel text-center py-16 rounded-xl border border-zinc-800 bg-zinc-900/10">
          <AlertCircle className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
          <h4 className="text-lg font-bold text-zinc-300">No experiments match query</h4>
          <p className="text-zinc-500 text-xs font-mono mt-1">
            query_status // 0_results_returned
          </p>
        </div>
      )}

      {/* Details Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
