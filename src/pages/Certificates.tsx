import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { CertificateCard } from '../components/CertificateCard';
import { usePortfolio } from '../data/portfolioData';

export const Certificates: React.FC = () => {
  const { certifications } = usePortfolio();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <SectionTitle
        title="Certifications & Credentials"
        subtitle="Verification records for my academic degrees, specializations, and data analyst coursework."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Description Card */}
        <div className="lg:col-span-5 space-y-6">
          <CertificateCard />

          <div className="glass-panel p-5 rounded-xl border border-zinc-800 bg-zinc-900/10">
            <h4 className="text-xs font-mono font-semibold uppercase text-amber-500 tracking-wider mb-3">
              // verification_registry
            </h4>
            <div className="space-y-3 font-sans text-sm text-zinc-400">
              <p>
                To maintain transparency, my qualifications are consolidated into a single cryptographically-signed PDF file.
              </p>
              <p>
                This bundle includes training verify links from platforms such as Coursera, Udemy, and academic institutions, validating my analytics competencies.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: PDF Viewer (Only visible on large viewports for premium UX) */}
        <div className="hidden lg:block lg:col-span-7">
          <div className="glass-panel rounded-xl border border-zinc-800 bg-zinc-900/20 p-4">
            <div className="flex items-center justify-between mb-3 px-2">
              <span className="font-mono text-xs text-zinc-500 flex items-center gap-1.5">
                PDF_VIEWER // My_Certificates.pdf
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">
                System: PDF.js / Built-in
              </span>
            </div>
            
            <iframe
              src={`${certifications.file}#toolbar=0`}
              title="Certificates Preview"
              className="w-full h-[650px] rounded-lg border border-zinc-800 bg-zinc-950"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
