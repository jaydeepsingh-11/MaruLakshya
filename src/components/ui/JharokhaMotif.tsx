import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

export const JharokhaLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="36" height="36" rx="8" fill="#7C2D12" />
    <rect x="4.5" y="4.5" width="31" height="31" rx="6" stroke="#D97706" strokeWidth="1.2" strokeOpacity="0.7" />
    {/* Traditional Rajasthan Jharokha Arch silhouette */}
    <path
      d="M11 31V18.5C11 15.6 13.5 13.8 15.5 12.2C17.4 10.7 19 8.8 20 7.5C21 8.8 22.6 10.7 24.5 12.2C26.5 13.8 29 15.6 29 18.5V31H11Z"
      fill="#FFFBEB"
    />
    {/* Inner flame / target arrow motif */}
    <path
      d="M20 13.5L23.5 21H21.2V27H18.8V21H16.5L20 13.5Z"
      fill="#C2410C"
    />
    <circle cx="20" cy="11.2" r="1.3" fill="#D97706" />
  </svg>
);

export const JharokhaDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center gap-3 w-full ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D97706]/40 to-[#C2410C]/40" />
    <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
      <path d="M12 1L16 6L12 11L8 6L12 1Z" stroke="#C2410C" strokeWidth="1.2" fill="#FFFBEB" />
      <circle cx="4" cy="6" r="1.5" fill="#D97706" />
      <circle cx="20" cy="6" r="1.5" fill="#D97706" />
    </svg>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D97706]/40 to-[#C2410C]/40" />
  </div>
);

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({ src, alt, className = '', fallbackLabel }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FED7AA] text-[#7C2D12] p-4 text-center ${className}`}
      >
        <BookOpen className="w-8 h-8 text-[#C2410C] mb-2" />
        <span className="text-xs font-medium text-[#7C2D12] line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
