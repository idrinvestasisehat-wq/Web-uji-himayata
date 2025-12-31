import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "h-10 w-10" }) => {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background Grid - Blue tones */}
      <rect x="5" y="5" width="28" height="28" fill="#93C5FD" /> {/* Top Left */}
      <rect x="36" y="5" width="28" height="28" fill="#3B82F6" /> {/* Top Mid */}
      <rect x="67" y="5" width="28" height="28" fill="#1D4ED8" /> {/* Top Right */}
      
      <rect x="5" y="36" width="28" height="28" fill="#60A5FA" /> {/* Mid Left */}
      <rect x="36" y="36" width="28" height="28" fill="#2563EB" /> {/* Mid Mid */}
      <rect x="67" y="36" width="28" height="28" fill="#1E40AF" /> {/* Mid Right */}
      
      <rect x="36" y="67" width="28" height="28" fill="#1D4ED8" /> {/* Bot Mid */}
      <rect x="67" y="67" width="28" height="28" fill="#172554" /> {/* Bot Right */}

      {/* Orange Arc / Swoosh at bottom left */}
      <path 
        d="M 5 67 L 33 67 L 33 95 C 18 95 5 82 5 67 Z" 
        fill="#F97316" 
      />
      <path 
        d="M 5 50 Q 5 95 50 95" 
        stroke="#F97316" 
        strokeWidth="12" 
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />

      {/* White 'C' cut-out effect */}
      <path 
        d="M 36 20 C 20 20 15 35 15 50 C 15 65 20 80 36 80" 
        stroke="white" 
        strokeWidth="8" 
        strokeLinecap="round"
        fill="none" 
      />
    </svg>
  );
};

export default Logo;