import type { SVGProps } from 'react';

/* Custom line-drawn icon set. 24×24, 1.2px stroke, currentColor. */

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 24, children, strokeWidth = 1.2, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const Horseshoe = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5.2 3.2C2.6 8.6 3.3 16.4 8 19.6c2.4 1.6 5.6 1.6 8 0 4.7-3.2 5.4-11 2.8-16.4" />
    <path d="M8.6 3.6c-1.9 4.9-1.4 11.2 1.6 13.3 1.1.8 2.5.8 3.6 0 3-2.1 3.5-8.4 1.6-13.3" />
    <path d="M5.2 3.2l3.4.4M18.8 3.2l-3.4.4" />
    <g fill="currentColor" stroke="none">
      <circle cx="6.1" cy="8.6" r=".42" />
      <circle cx="6.3" cy="12.6" r=".42" />
      <circle cx="7.7" cy="16.2" r=".42" />
      <circle cx="17.9" cy="8.6" r=".42" />
      <circle cx="17.7" cy="12.6" r=".42" />
      <circle cx="16.3" cy="16.2" r=".42" />
    </g>
  </Svg>
);

export const Moon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M19.6 14.9A8.2 8.2 0 0 1 9.1 4.4a8.2 8.2 0 1 0 10.5 10.5Z" />
    <path d="M17 4.5v2M16 5.5h2" strokeWidth={0.9} />
  </Svg>
);

export const Hoofprint = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8.2 20.2C4.6 17.6 4 11.2 5.6 7.6 7 4.6 9.4 3.2 12 3.2s5 1.4 6.4 4.4c1.6 3.6 1 10-2.6 12.6" />
    <path d="M9.8 19.6 12 12.4l2.2 7.2" />
  </Svg>
);

export const ManeLine = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 17.5c3-1 4.6-4 6-7.4S13 3.2 18.5 3" />
    <path d="M5.5 20.5c3.2-1.2 5-4.4 6.6-8S16 6.4 21 5.8" />
    <path d="M3.4 21c2.2-.6 3.4-1.8 4.4-3.4" />
  </Svg>
);

export const Eye = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.8 12.4C6 7.6 17.4 7 21.2 11.6 17.6 15.6 7 16.4 2.8 12.4Z" />
    <circle cx="12" cy="12" r="2.6" />
    <path d="M7.4 9.2 6.6 7.8M10.4 8.2l-.3-1.5M13.6 8.1l.2-1.5M16.6 8.8l.8-1.3" strokeWidth={0.9} />
  </Svg>
);

export const ArrowRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 12h17M14.5 6.5 20 12l-5.5 5.5" />
  </Svg>
);

export const ArrowLeft = (p: IconProps) => (
  <Svg {...p}>
    <path d="M21 12H4M9.5 6.5 4 12l5.5 5.5" />
  </Svg>
);

export const Pause = (p: IconProps) => (
  <Svg {...p}>
    <path d="M9 6v12M15 6v12" />
  </Svg>
);

export const Play = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8 5.5v13L18.5 12 8 5.5Z" />
  </Svg>
);

export const Instagram = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17" cy="7" r=".5" fill="currentColor" stroke="none" />
  </Svg>
);

export const Mail = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </Svg>
);

export const Close = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 5l14 14M19 5 5 19" />
  </Svg>
);
