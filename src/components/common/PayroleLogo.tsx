import React from 'react';

interface PayroleLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const PayroleLogo: React.FC<PayroleLogoProps> = ({ 
  size = 'md', 
  showText = false,
  className = '' 
}) => {
  const sizeMap = {
    sm: { box: 'w-7 h-7', icon: 28, text: 'text-sm', subtext: 'text-[9px]' },
    md: { box: 'w-9 h-9', icon: 36, text: 'text-base', subtext: 'text-[11px]' },
    lg: { box: 'w-11 h-11', icon: 44, text: 'text-xl', subtext: 'text-xs' },
    xl: { box: 'w-14 h-14', icon: 56, text: 'text-2xl', subtext: 'text-sm' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Authentic PayroleHR Vector Emblem matching reference screenshot */}
      <div className={`relative ${currentSize.box} rounded-xl bg-gradient-to-br from-[#0c1833] via-[#0b142b] to-[#060c1d] border border-cyan-500/30 p-1 flex items-center justify-center flex-shrink-0 shadow-lg shadow-cyan-950/50 group`}>
        {/* Ambient neon glow behind emblem */}
        <div className="absolute inset-0 rounded-xl bg-cyan-500/15 blur-sm -z-10" />

        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="pyr-primary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#38bdf8" />
              <stop offset="50%" stop-color="#06b6d4" />
              <stop offset="100%" stop-color="#3b82f6" />
            </linearGradient>
            <linearGradient id="pyr-accent" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#10b981" />
              <stop offset="100%" stop-color="#06b6d4" />
            </linearGradient>
            <linearGradient id="pyr-visor" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stop-color="#06b6d4" />
              <stop offset="50%" stop-color="#67e8f9" />
              <stop offset="100%" stop-color="#06b6d4" />
            </linearGradient>
          </defs>

          {/* Outer Crest / Shield Framework */}
          <path
            d="M24 4L38 11V22C38 31.5 32 39.5 24 44C16 39.5 10 31.5 10 22V11L24 4Z"
            fill="#091326"
            stroke="url(#pyr-primary)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Circuit connection nodes */}
          <circle cx="24" cy="9" r="1.5" fill="#38bdf8" />
          <circle cx="15" cy="14" r="1.2" fill="#06b6d4" />
          <circle cx="33" cy="14" r="1.2" fill="#06b6d4" />

          {/* Cyber Visor / Core Line */}
          <rect
            x="16"
            y="20"
            width="16"
            height="5.5"
            rx="2.75"
            fill="url(#pyr-visor)"
          />

          {/* Internal Neon Eye Nodes */}
          <circle cx="20" cy="22.75" r="1.2" fill="#0c1833" />
          <circle cx="28" cy="22.75" r="1.2" fill="#0c1833" />

          {/* Payroll Flow / Data Grid Lines */}
          <path
            d="M17 29H31"
            stroke="url(#pyr-accent)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M20 33H28"
            stroke="url(#pyr-primary)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M22 37H26"
            stroke="url(#pyr-accent)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Subtly illuminated corner nodes */}
          <circle cx="24" cy="40" r="1" fill="#38bdf8" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <span className={`font-bold text-white tracking-tight leading-tight ${currentSize.text}`}>
            PayroleHR
          </span>
          <span className={`text-slate-400 font-medium tracking-wide ${currentSize.subtext}`}>
            HR & Payroll Suite
          </span>
        </div>
      )}
    </div>
  );
};
