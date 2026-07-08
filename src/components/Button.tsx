import React from 'react';
import { cn } from '../lib/utils';
import { motion, HTMLMotionProps } from 'motion/react';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children,
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-display font-bold uppercase tracking-widest transition-all disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";
  
  const variants = {
    primary: "bg-fc-crimson text-white hover:bg-fc-crimson-dark border-b-4 border-fc-crimson-dark hover:translate-y-[2px] hover:border-b-2 active:border-b-0 active:translate-y-[4px]",
    secondary: "bg-[#1a1a1a] text-white hover:bg-[#222] border-b-4 border-[#0f0f0f] hover:translate-y-[2px] hover:border-b-2 active:border-b-0 active:translate-y-[4px]",
    outline: "border-2 border-fc-gray/30 text-white hover:border-fc-crimson hover:text-fc-crimson",
    ghost: "text-fc-gray hover:text-white hover:bg-white/5",
  };
  
  const sizes = {
    sm: "h-10 px-4 text-xs",
    md: "h-14 px-6 text-sm",
    lg: "h-16 px-8 text-base",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
