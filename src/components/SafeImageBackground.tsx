import React, { useState } from 'react';
import { Mountain, Flame, Crosshair, Shield, Activity, Image as ImageIcon } from 'lucide-react';

type FallbackType = 'runningCamp' | 'mountainCamp' | 'wrestlingCamp' | 'dietCamp' | 'profileCamp' | 'stoneTexture' | 'tatamiTexture';

interface SafeImageBackgroundProps {
  imageUrl?: string;
  fallbackType?: FallbackType;
  className?: string;
  children?: React.ReactNode;
  overlayOpacity?: number;
  grayscale?: boolean;
}

export function SafeImageBackground({
  imageUrl,
  fallbackType = 'mountainCamp',
  className = '',
  children,
  overlayOpacity = 0.5,
  grayscale = true,
}: SafeImageBackgroundProps) {
  const [imgError, setImgError] = useState(false);

  const renderFallbackIcon = () => {
    switch (fallbackType) {
      case 'runningCamp': return <Activity size={120} className="text-white/5" />;
      case 'wrestlingCamp': return <Shield size={120} className="text-white/5" />;
      case 'dietCamp': return <Flame size={120} className="text-white/5" />;
      case 'profileCamp': return <Crosshair size={120} className="text-white/5" />;
      case 'tatamiTexture': return <Shield size={120} className="text-white/5" />;
      default: return <Mountain size={120} className="text-white/5" />;
    }
  };

  const getFallbackGradient = () => {
    switch (fallbackType) {
      case 'runningCamp': return 'from-[#070A0F] via-[#0d131f] to-[#070A0F]';
      case 'wrestlingCamp': return 'from-[#1a0505] via-[#0d0202] to-[#070A0F]';
      case 'dietCamp': return 'from-[#070A0F] via-[#12161f] to-[#070A0F]';
      case 'profileCamp': return 'from-[#070A0F] via-[#10141d] to-[#070A0F]';
      default: return 'from-[#070A0F] via-[#101622] to-[#070A0F]';
    }
  };

  const showFallback = !imageUrl || imgError;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {showFallback ? (
        <div className={`absolute inset-0 bg-gradient-to-br ${getFallbackGradient()} z-0 flex items-center justify-center overflow-hidden`}>
          <div className="camp-texture-stone opacity-50 absolute inset-0 mix-blend-overlay" />
          <div className="absolute inset-0 flex items-center justify-center opacity-30 transform scale-150">
             {renderFallbackIcon()}
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div 
            className={`absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-105 ${grayscale ? 'grayscale mix-blend-luminosity' : ''}`}
            style={{ backgroundImage: `url('${imageUrl}')`, opacity: overlayOpacity }}
          />
          {/* Invisible img tag just to catch load errors */}
          <img 
            src={imageUrl} 
            alt="background" 
            className="hidden" 
            onError={() => setImgError(true)} 
          />
        </div>
      )}
      
      {/* Universal Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="fog-overlay opacity-80" />
        <div className="stone-overlay mix-blend-overlay opacity-60" />
      </div>

      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
