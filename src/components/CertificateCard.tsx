import React from 'react';
import { Award, Eye, Download, ShieldCheck } from 'lucide-react';
import { usePortfolio } from '../data/portfolioData';

export const CertificateCard: React.FC = () => {
  const { certifications, personal } = usePortfolio();

  return (
    <div className="glass-panel max-w-xl mx-auto rounded-xl p-6 border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700/80 transition-all duration-300 group">
      {/* Decors */}
      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 mb-4">
        <span>File Identifier: certificates_ledger</span>
        <span className="text-amber-500 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          VERIFIED
        </span>
      </div>

      <div className="flex items-start gap-4">
        {/* Certificate Stamp Icon */}
        <div className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-amber-500 group-hover:border-amber-500/30 transition-colors">
          <Award className="w-8 h-8" />
        </div>

        {/* Certificate Meta */}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-zinc-100 group-hover:text-amber-500 transition-colors">
            Certifications & Credentials Bundle
          </h3>
          <p className="text-xs text-zinc-500 font-mono mt-0.5">
            Compiled by {personal.name}
          </p>
          <p className="text-sm text-zinc-400 font-sans mt-3 leading-relaxed">
            This document contains verified academic certifications, technical courses, and specialization achievements completed during my studies and analytics practice.
          </p>
        </div>
      </div>

      <div className="h-[1px] bg-zinc-900 my-5" />

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={certifications.file}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 flex-1 px-4 py-2.5 rounded-lg bg-amber-500 text-zinc-950 hover:bg-amber-600 font-semibold text-xs transition-colors"
        >
          <Eye className="w-4 h-4" />
          View Certificates PDF
        </a>
        <a
          href={certifications.file}
          download="Himanshu_Mishra_Certificates.pdf"
          className="flex items-center justify-center gap-2 flex-1 px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-semibold text-xs transition-colors"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </a>
      </div>
    </div>
  );
};
