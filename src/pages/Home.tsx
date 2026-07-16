import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { SectionTitle } from '../components/SectionTitle';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetailsModal } from '../components/ProjectDetailsModal';
import { Skills } from '../components/Skills';
import { Button } from '../components/Button';
import { usePortfolio } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';

export const Home: React.FC = () => {
  const { featuredProjects } = usePortfolio();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Take the first 3 projects for the home page preview
  const previewProjects = featuredProjects.slice(0, 3);

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <Hero />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Curated Projects Section */}
        <section id="featured-projects" className="scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <SectionTitle 
              title="Featured Research" 
              subtitle="Selected data analysis, statistical research, and machine learning pipelines."
            />
            <div className="shrink-0 mb-12">
              <Link to="/projects">
                <Button variant="outline" size="sm" className="w-full sm:w-auto">
                  View All Projects.log
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onOpenDetails={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="scroll-mt-20">
          <SectionTitle 
            title="Core Capabilities" 
            subtitle="My stack is customized for cleaning, modeling, and telling stories through datasets."
          />
          <Skills />
        </section>

        {/* Interactive CTA to Contact */}
        <section className="glass-panel rounded-xl p-8 border border-zinc-800 bg-zinc-900/10 text-center relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
          <h3 className="text-2xl font-bold text-zinc-100 mb-3">
            Interested in collaborating on a data project?
          </h3>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto font-sans leading-relaxed mb-6">
            Let's translate your complex datasets into clear, interactive visualizations and statistical answers.
          </p>
          <Link to="/contact">
            <Button variant="primary">
              Initialize Connection
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </section>
      </div>

      {/* Details Modal */}
      <ProjectDetailsModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
