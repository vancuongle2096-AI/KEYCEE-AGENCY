import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function Logo({ className = "", iconOnly = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {/* Icon Part */}
      <div className="relative w-12 h-12 shrink-0 group">
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_0_12px_rgba(0,240,255,0.4)] group-hover:scale-110 transition-transform duration-300"
        >
          {/* Gradient Definition */}
          <defs>
            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F0FF" />
              <stop offset="100%" stopColor="#9D4EDD" />
            </linearGradient>
          </defs>

          {/* Stylized 'K' (Left Part) */}
          <path 
            d="M10 20V80M10 50L40 20M10 50L40 80" 
            stroke="white" 
            strokeWidth="12" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
          
          {/* Key Head (Circle) */}
          <circle cx="15" cy="50" r="10" fill="url(#logo-gradient)" />
          <circle cx="15" cy="50" r="4" fill="white" />

          {/* Key Shaft connecting to 'C' */}
          <path 
            d="M25 50H50" 
            stroke="url(#logo-gradient)" 
            strokeWidth="8" 
            strokeLinecap="round"
          />
          <path 
            d="M35 50V58M42 50V58" 
            stroke="url(#logo-gradient)" 
            strokeWidth="4" 
            strokeLinecap="round"
          />

          {/* Stylized 'C' (Right Part) */}
          <path 
            d="M85 30C80 20 70 15 55 15C35 15 20 30 20 50C20 70 35 85 55 85C70 85 80 80 85 70" 
            stroke="url(#logo-gradient)" 
            strokeWidth="10" 
            strokeLinecap="round"
            className="opacity-90"
          />

          {/* Network Nodes inside 'C' */}
          <circle cx="55" cy="50" r="6" fill="white" />
          <circle cx="75" cy="30" r="4" fill="white" />
          <circle cx="75" cy="70" r="4" fill="white" />
          <circle cx="45" cy="30" r="4" fill="white" />
          <circle cx="45" cy="70" r="4" fill="white" />
          
          <line x1="55" y1="50" x2="75" y2="30" stroke="white" strokeWidth="2" strokeDasharray="2 2" />
          <line x1="55" y1="50" x2="75" y2="70" stroke="white" strokeWidth="2" strokeDasharray="2 2" />
          <line x1="55" y1="50" x2="45" y2="30" stroke="white" strokeWidth="2" strokeDasharray="2 2" />
          <line x1="55" y1="50" x2="45" y2="70" stroke="white" strokeWidth="2" strokeDasharray="2 2" />

          {/* Signal Waves */}
          <path d="M85 40C88 43 90 46 90 50C90 54 88 57 85 60" stroke="url(#logo-gradient)" strokeWidth="4" strokeLinecap="round" />
          <path d="M92 35C96 40 98 45 98 50C98 55 96 60 92 65" stroke="url(#logo-gradient)" strokeWidth="4" strokeLinecap="round" className="opacity-60" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-black tracking-tight text-white uppercase">
            KeyCee
          </span>
          <span className="text-2xl font-black tracking-tight text-cyan-accent uppercase">
            Media
          </span>
        </div>
      )}
    </div>
  );
}
