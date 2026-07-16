import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-colors duration-200 rounded-lg cursor-pointer font-sans';
  
  const variants = {
    primary: 'bg-amber-500 text-zinc-950 hover:bg-amber-600 active:bg-amber-700',
    secondary: 'bg-zinc-900 border border-zinc-850 text-zinc-300 hover:text-zinc-100 hover:bg-zinc-850 hover:border-zinc-800',
    outline: 'border border-amber-500/40 text-amber-500 hover:bg-amber-500/5 active:bg-amber-500/10',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs font-mono',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
