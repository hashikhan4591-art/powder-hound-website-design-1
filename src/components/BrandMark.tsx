import React from 'react';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Minimal architectural Swiss-alpine ridge mark for Powder Hound.
 * Sharp geometric line construction — zero cartoonish styling.
 */
export function BrandMark({
  className = 'w-6 h-4',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 20L12.5 3L19.5 13.5L25 6.5L35 20"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M8.5 20L12.5 13.8L16.5 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M2.5 8H13.5" />
      <path d="M9 3.5L13.5 8L9 12.5" />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M4 12L12 4" />
      <path d="M5.5 4H12V10.5" />
    </svg>
  );
}

export function BagIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M4 6.5H16L17 17.5H3L4 6.5Z" />
      <path d="M7 6.5V5C7 3.34315 8.34315 2 10 2C11.6569 2 13 3.34315 13 5V6.5" />
    </svg>
  );
}

export function CloseIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M4 4L16 16" />
      <path d="M16 4L4 16" />
    </svg>
  );
}

export function MenuIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M2.5 6H17.5" />
      <path d="M2.5 14H17.5" />
    </svg>
  );
}

export function CheckIcon({ size = 14, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M2.5 8.5L6.2 12L13.5 4.2" />
    </svg>
  );
}

export function PlayIcon({ size = 11, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M2.5 1.75L10.25 6L2.5 10.25V1.75Z" />
    </svg>
  );
}

export function PauseIcon({ size = 11, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="2.2" y="1.8" width="2.4" height="8.4" />
      <rect x="7.4" y="1.8" width="2.4" height="8.4" />
    </svg>
  );
}
