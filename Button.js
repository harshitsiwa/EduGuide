import React from 'react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  className = '', 
  type = 'button',
  disabled = false
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 active:scale-95 focus:outline-none disabled:opacity-50 disabled:pointer-events-none';
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan text-white shadow-lg hover:shadow-brand-glow hover:-translate-y-0.5',
    secondary: 'bg-white/10 dark:bg-brand-slateLight/30 text-brand-slate dark:text-slate-200 border border-white/20 dark:border-brand-slateLight/50 hover:bg-white/20 dark:hover:bg-brand-slateLight/50',
    outline: 'bg-transparent text-brand-indigo dark:text-brand-cyan border-2 border-brand-indigo dark:border-brand-cyan hover:bg-brand-indigo hover:text-white dark:hover:bg-brand-cyan dark:hover:text-brand-dark hover:-translate-y-0.5',
    accent: 'bg-gradient-to-r from-brand-cyan to-brand-purple text-brand-dark font-bold hover:shadow-cyan-500/20 hover:-translate-y-0.5'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};
