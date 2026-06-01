import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Magnetic from './Magnetic';

export function Button({ 
  children, 
  variant = 'primary', 
  className, 
  magnetic = true, 
  ...props 
}) {
  const baseStyles = "relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium transition-all duration-500 hover:scale-105 active:scale-95";
  
  const variants = {
    primary: "bg-blue text-white px-8 py-4 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]",
    secondary: "bg-transparent text-white border border-white/20 px-8 py-4 hover:border-white/50 hover:bg-white/5 glass",
    text: "bg-transparent text-white px-4 py-2 hover:text-cyan"
  };

  const classes = twMerge(clsx(baseStyles, variants[variant], className));

  const buttonContent = (
    <button className={classes} {...props}>
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 z-0 bg-gradient-accent opacity-0 transition-opacity duration-500 hover:opacity-100" />
      )}
    </button>
  );

  if (magnetic) {
    return (
      <div className="inline-block">
        <Magnetic strength={20}>
          {buttonContent}
        </Magnetic>
      </div>
    );
  }

  return buttonContent;
}
