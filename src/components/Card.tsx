import React from 'react';
import { cn } from '../lib/utils';

export interface CardProps {
  glow?: boolean;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  key?: React.Key;
}

export function Card({ className, glow, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-[#0a0a0a] border-2 border-white/5 relative overflow-hidden",
        glow && "bg-[#0f0f0f] border-fc-crimson/30 shadow-[0_8px_30px_rgba(217,4,41,0.15)]",
        className
      )}
      {...props}
    >
      {glow && (
        <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-fc-crimson blur-[80px] opacity-20 pointer-events-none" />
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
