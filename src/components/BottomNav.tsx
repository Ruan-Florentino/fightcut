import React from 'react';
import { Mountain, Scale, Utensils, Shield } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export type Tab = 'home' | 'weight' | 'diet' | 'training' | 'profile';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const WrestlingIcon = ({ size = 24, strokeWidth = 2, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>
    <path d="M9.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>
    <path d="M11 11.5l1.5-2 1.5 2V15"/>
    <path d="M12.5 15v7"/>
    <path d="M12.5 22h-3"/>
    <path d="M12.5 22h3"/>
    <path d="M14.5 11.5c1.5 0 2.5 1 2.5 2.5V17"/>
    <path d="M9.5 11.5c-1.5 0-2.5 1-2.5 2.5V17"/>
  </svg>
);

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Mountain, label: 'Início' },
    { id: 'weight', icon: Scale, label: 'Peso' },
    { id: 'diet', icon: Utensils, label: 'Dieta' },
    { id: 'training', icon: WrestlingIcon, label: 'Treino' },
    { id: 'profile', icon: Shield, label: 'Perfil' },
  ] as const;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none flex justify-center">
      <div className="w-full max-w-[430px] bg-[#070A0F]/95 backdrop-blur-xl border-t border-[#8e9299]/30 pointer-events-auto pb-safe relative overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.8)]">
        <div className="camp-texture-stone" />
        <nav className="flex items-center justify-between px-2 py-3 relative z-10">
          {tabs.map(({ id, icon: Icon, label }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => onTabChange(id as Tab)}
                className={cn(
                  "relative flex-1 flex flex-col items-center justify-center py-2 px-1 transition-colors",
                  isActive ? "text-fc-crimson" : "text-fc-gray hover:text-white"
                )}
              >
                <Icon size={20} strokeWidth={isActive ? 2 : 1.5} className="mb-1.5" />
                <span className={cn(
                  "text-[8px] uppercase tracking-[0.2em] font-bold",
                  isActive ? "opacity-100" : "opacity-70"
                )}>
                  {label}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-fc-crimson rounded-full shadow-[0_0_8px_rgba(217,4,41,0.8)]"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
