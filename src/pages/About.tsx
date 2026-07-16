import React from 'react';
import { Mail, Phone, MapPin, FileText } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { Skills } from '../components/Skills';
import { Button } from '../components/Button';
import { usePortfolio } from '../data/portfolioData';

export const About: React.FC = () => {
  const { personal, about } = usePortfolio();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 text-left">
      <SectionTitle
        title="About"
        subtitle="Behind the analytics pipelines, data models, and business insights."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
        {/* Profile Card / Bio Info */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-xl border border-zinc-900 bg-zinc-900/10">
            <p className="text-zinc-300 text-lg leading-relaxed font-sans mb-6">
              {about.bio}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={personal.portfolioResume}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button variant="primary" className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Download Resume
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Contact Information Grid */}
        <div className="lg:col-span-5">
          <div className="glass-panel p-6 rounded-xl border border-zinc-900 bg-zinc-900/30">
            <h3 className="text-xs font-sans font-bold uppercase text-amber-500 tracking-wider mb-5">
              Contact Information
            </h3>
            
            <div className="space-y-4">
              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-400">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-[9px] text-zinc-500 font-sans uppercase font-bold tracking-wider mb-0.5">Location</span>
                  <span className="text-sm font-semibold text-zinc-200">{personal.location}</span>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-400">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-[9px] text-zinc-500 font-sans uppercase font-bold tracking-wider mb-0.5">Email</span>
                  <a href={`mailto:${personal.email}`} className="text-sm font-semibold text-zinc-200 hover:text-amber-500 transition-colors">
                    {personal.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-zinc-950 border border-zinc-900 text-zinc-400">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="block text-[9px] text-zinc-500 font-sans uppercase font-bold tracking-wider mb-0.5">Phone</span>
                  <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} className="text-sm font-semibold text-zinc-200 hover:text-amber-500 transition-colors">
                    {personal.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="border-t border-zinc-900 pt-16">
        <SectionTitle
          title="Technical Skills"
          subtitle="A comprehensive list of analytical libraries, database systems, and development tooling."
        />
        <Skills />
      </div>
    </div>
  );
};
