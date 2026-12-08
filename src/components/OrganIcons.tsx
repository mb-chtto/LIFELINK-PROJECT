import React from 'react';

interface OrganIconProps {
  organId: string;
  className?: string;
}

export const OrganIllustration: React.FC<OrganIconProps> = ({ organId, className = 'w-12 h-12' }) => {
  switch (organId) {
    case 'kidney':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M25 14C16 14 11 22 11 32C11 42 16 50 25 50C29 50 31 46 31 42C31 38 27 36 27 32C27 28 31 26 31 22C31 18 29 14 25 14Z"
            fill="#E0F0FF"
            stroke="#2878C8"
            strokeWidth="2.4"
          />
          <path
            d="M39 14C48 14 53 22 53 32C53 42 48 50 39 50C35 50 33 46 33 42C33 38 37 36 37 32C37 28 33 26 33 22C33 18 35 14 39 14Z"
            fill="#E0F0FF"
            stroke="#123B68"
            strokeWidth="2.4"
          />
          <path d="M29 33V54M35 33V54" stroke="#20A89A" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'liver':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 24C12 18 20 15 32 16C44 17 53 20 53 27C53 33 44 36 36 39C28 42 22 48 16 46C11 44 12 31 12 24Z"
            fill="#D8F3EF"
            stroke="#20A89A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M32 17C30 24 28 32 25 40" stroke="#123B68" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 52C32 52 13 40 13 26C13 19.5 18 15 24 15C28 15 30.8 17 32 19.5C33.2 17 36 15 40 15C46 15 51 19.5 51 26C51 40 32 52 32 52Z"
            fill="#FDE8EA"
            stroke="#E65B64"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M26 15V9M32 17V8M38 15L42 10" stroke="#123B68" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M21 30H27L30 24L33 36L36 28L39 30H44" stroke="#123B68" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'lungs':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 10V26M32 26L24 31M32 26L40 31" stroke="#123B68" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M27 21C19 21 12 29 12 41C12 47 16 50 22 50C26 50 28 47 28 42V25C28 22.5 27.5 21 27 21Z"
            fill="#E0F0FF"
            stroke="#2878C8"
            strokeWidth="2.4"
          />
          <path
            d="M37 21C45 21 52 29 52 41C52 47 48 50 42 50C38 50 36 47 36 42V25C36 22.5 36.5 21 37 21Z"
            fill="#E0F0FF"
            stroke="#2878C8"
            strokeWidth="2.4"
          />
        </svg>
      );
    case 'pancreas':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 40C14 34 20 31 28 30C36 29 44 22 50 24C54 25 53 31 48 35C41 40 33 42 25 45C18 47 14 45 14 40Z"
            fill="#D8F3EF"
            stroke="#20A89A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M19 40C28 38 38 33 47 28" stroke="#123B68" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
        </svg>
      );
    case 'intestine':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M17 18C17 14 23 14 26 17C29 20 35 20 38 17C41 14 47 14 47 20C47 25 41 26 32 26C23 26 17 28 17 33C17 38 23 39 32 39C41 39 47 40 47 45C47 50 40 50 34 48C28 46 21 48 20 53"
            stroke="#123B68"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 18C17 14 23 14 26 17C29 20 35 20 38 17C41 14 47 14 47 20C47 25 41 26 32 26C23 26 17 28 17 33C17 38 23 39 32 39C41 39 47 40 47 45C47 50 40 50 34 48C28 46 21 48 20 53"
            stroke="#E0F0FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cornea':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 32C15 21 23 16 32 16C41 16 49 21 55 32C49 43 41 48 32 48C23 48 15 43 9 32Z"
            fill="#F2F7FC"
            stroke="#123B68"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="9.5" fill="#2878C8" fillOpacity="0.2" stroke="#2878C8" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="4" fill="#123B68" />
          <circle cx="35" cy="29" r="1.5" fill="#FFFFFF" />
        </svg>
      );
    case 'skin':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="16" width="40" height="32" rx="6" fill="#F2F7FC" stroke="#20A89A" strokeWidth="2.4" />
          <path d="M12 26H52M12 36H52" stroke="#20A89A" strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="24" cy="21" r="2" fill="#123B68" />
          <circle cx="38" cy="31" r="2" fill="#2878C8" />
          <circle cx="28" cy="41" r="2" fill="#20A89A" />
        </svg>
      );
    case 'bone':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M21 15C17 15 15 19 18 22L22 25L39 42L42 46C45 49 49 47 49 43C49 40 46 39 44 39C46 37 46 33 42 31L26 17C26 14 23 15 21 15Z"
            fill="#F2F7FC"
            stroke="#123B68"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="19" cy="20" r="4.5" fill="#E0F0FF" stroke="#123B68" strokeWidth="2.2" />
          <circle cx="25" cy="15" r="4.5" fill="#E0F0FF" stroke="#123B68" strokeWidth="2.2" />
          <circle cx="44" cy="44" r="4.5" fill="#E0F0FF" stroke="#123B68" strokeWidth="2.2" />
          <circle cx="39" cy="49" r="4.5" fill="#E0F0FF" stroke="#123B68" strokeWidth="2.2" />
        </svg>
      );
    case 'heart-valves':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="19" fill="#FDE8EA" stroke="#E65B64" strokeWidth="2.4" />
          <path d="M32 13V32M32 32L16 42M32 32L48 42" stroke="#123B68" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="32" r="3.5" fill="#E65B64" />
        </svg>
      );
  }
};
