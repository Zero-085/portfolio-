import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-amber-500 font-semibold tracking-widest uppercase">
          [ query_ref: {title.toLowerCase().replace(/\s+/g, '_')} ]
        </span>
        <div className="h-[1px] flex-1 bg-zinc-800" />
      </div>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-sans"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <p className="mt-3 text-lg text-zinc-400 max-w-3xl font-sans">
          {subtitle}
        </p>
      )}
    </div>
  );
};
