import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="text-left mb-12">
      <div className="w-10 h-0.75 bg-amber-500/80 rounded mb-4" />
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl font-sans"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base text-zinc-400 max-w-3xl font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
