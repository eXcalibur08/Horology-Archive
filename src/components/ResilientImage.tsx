import { useState } from 'react';
import { Watch } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackAccent?: string;
  className?: string;
  theme?: 'dark' | 'light';
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackAccent = '#B6A17C',
  className = '',
  theme = 'dark',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden ${
          theme === 'dark'
            ? 'bg-[#181A1C] text-[#F4F1EA]'
            : 'bg-[#E7E2D6] text-[#101112]'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 50% 42%, ${fallbackAccent}, transparent 68%)`,
          }}
        />
        <svg
          viewBox="0 0 180 180"
          className="relative w-32 h-32 mb-3 opacity-85"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="90"
            cy="90"
            r="68"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.25"
          />
          <circle
            cx="90"
            cy="90"
            r="56"
            stroke={fallbackAccent}
            strokeWidth="1.5"
          />
          <circle
            cx="90"
            cy="90"
            r="46"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeDasharray="2 6"
            strokeWidth="1"
          />
          <line
            x1="90"
            y1="38"
            x2="90"
            y2="46"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line
            x1="90"
            y1="134"
            x2="90"
            y2="142"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line
            x1="38"
            y1="90"
            x2="46"
            y2="90"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line
            x1="134"
            y1="90"
            x2="142"
            y2="90"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line
            x1="90"
            y1="90"
            x2="90"
            y2="56"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="90"
            y1="90"
            x2="116"
            y2="104"
            stroke={fallbackAccent}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="90" cy="90" r="3.2" fill={fallbackAccent} />
        </svg>
        <div className="relative flex items-center gap-2 text-xs font-mono tracking-wider opacity-75 px-4 text-center">
          <Watch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{fallbackTitle}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
