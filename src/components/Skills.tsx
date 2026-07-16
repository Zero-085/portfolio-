import React from 'react';
import { Code2, BarChart3, Layers, Settings } from 'lucide-react';
import { usePortfolio } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const { skills } = usePortfolio();

  const categories = [
    {
      title: 'Languages',
      icon: <Code2 className="w-5 h-5 text-amber-500" />,
      items: skills.languages,
      description: 'Core programming languages used for scripting and analysis.',
    },
    {
      title: 'Analytics & BI',
      icon: <BarChart3 className="w-5 h-5 text-emerald-500" />,
      items: skills.analytics,
      description: 'Libraries, tools, and methodologies for modeling and visualizing data.',
    },
    {
      title: 'Frameworks',
      icon: <Layers className="w-5 h-5 text-indigo-400" />,
      items: skills.frameworks,
      description: 'Web framework wrappers and application runtimes.',
    },
    {
      title: 'Tools & Database',
      icon: <Settings className="w-5 h-5 text-amber-500" />,
      items: skills.tools,
      description: 'Development environments, version control, and storage systems.',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {categories.map((category) => (
        <div
          key={category.title}
          className="glass-panel rounded-xl p-6 border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700/80 transition-all duration-300 group"
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 group-hover:border-zinc-700 transition-colors">
              {category.icon}
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-100">{category.title}</h3>
              <p className="text-xs text-zinc-500 font-mono mt-0.5">{category.description}</p>
            </div>
          </div>

          <div className="h-[1px] bg-zinc-900 my-4" />

          {/* Badges Grid */}
          <div className="flex flex-wrap gap-2">
            {category.items.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-lg bg-zinc-900/80 border border-zinc-800 text-zinc-300 text-xs font-mono hover:border-amber-500/40 hover:text-zinc-100 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
