import React, { useState } from 'react';
import { HeartPulse } from 'lucide-react';

interface LogoProps {
  className?: string;
  size?: number;
  light?: boolean;
}

export const LifeLinkLogo: React.FC<LogoProps> = ({ className = '', size = 36, light = false }) => {
  const navyOrWhite = light ? '#FFFFFF' : '#123B68';
  const teal = '#20A89A';
  const coral = '#E65B64';
  const blue = light ? '#93C5FD' : '#2878C8';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer connecting link ring */}
        <circle
          cx="22"
          cy="22"
          r="19.5"
          stroke={blue}
          strokeOpacity={light ? 0.35 : 0.22}
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        {/* Heart silhouette */}
        <path
          d="M22 35.2C22 35.2 9.5 27.6 9.5 17.9C9.5 13.7 12.7 10.5 16.6 10.5C19 10.5 21 11.7 22 13.4C23 11.7 25 10.5 27.4 10.5C31.3 10.5 34.5 13.7 34.5 17.9C34.5 27.6 22 35.2 22 35.2Z"
          fill={light ? 'rgba(255,255,255,0.1)' : '#F2F7FC'}
          stroke={navyOrWhite}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Connecting life-line pulse */}
        <path
          d="M7 22H14.5L17.4 16.8L21.3 26.8L24.8 18.6L27.2 22H37"
          stroke={teal}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Linking nodes */}
        <circle cx="7" cy="22" r="2.2" fill={coral} />
        <circle cx="37" cy="22" r="2.2" fill={teal} />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${
          light ? 'text-white' : 'text-[#123B68]'
        }`}
      >
        LIFE <span className={light ? 'text-[#5EEAD4]' : 'text-[#20A89A]'}>LINK</span>
      </span>
    </span>
  );
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Medical Awareness Illustration',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2F7FC] to-[#E2EEF9] text-[#123B68] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <HeartPulse className="w-10 h-10 text-[#20A89A] mb-2" strokeWidth={1.75} />
        <p className="text-sm font-medium text-[#123B68]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
