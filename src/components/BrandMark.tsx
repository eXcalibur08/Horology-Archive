interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-6 h-7' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 4H27M5 34H27"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
      <path
        d="M7.5 4L24.5 34M24.5 4L7.5 34"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <path
        d="M7.5 4V11.5C7.5 14.8 11.2 17.6 16 19C20.8 17.6 24.5 14.8 24.5 11.5V4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M7.5 34V26.5C7.5 23.2 11.2 20.4 16 19C20.8 20.4 24.5 23.2 24.5 26.5V34"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
    </svg>
  );
}
