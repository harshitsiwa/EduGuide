import React from 'react';

export const GlassCard = ({ 
  children, 
  className = '', 
  hoverEffect = true,
  onClick
}) => {
  const baseCard = 'glassmorphism rounded-2xl shadow-xl overflow-hidden backdrop-blur-md';
  const hoverCard = hoverEffect ? 'glass-card-hover' : '';
  const clickCard = onClick ? 'cursor-pointer' : '';

  return (
    <div
      onClick={onClick}
      className={`${baseCard} ${hoverCard} ${clickCard} ${className}`}
    >
      {children}
    </div>
  );
};
