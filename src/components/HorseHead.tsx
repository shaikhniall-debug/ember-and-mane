import { motion } from 'framer-motion';
import { EASE_IN_OUT } from '../lib/motion';

/**
 * A single-line drawing of a horse's head in profile (facing left),
 * plus a few mane strands. viewBox 0 0 200 210.
 * The first path is the main contour; the rest are details drawn after it.
 */
export const HORSE_PATHS = [
  // Contour: crest → near ear → forehead → face → muzzle → chin → jaw → jowl → throat
  'M162 204 C156 166 146 112 128 62 C125 46 122 30 118 14 C112 26 108 38 107 48 C98 54 91 62 85 73 C73 95 57 115 43 127 C33 135 27 146 33 152 C37 157 45 157 51 154 C57 158 63 158 67 154 C80 150 92 153 104 149 C116 145 122 135 120 124 C123 150 127 174 132 206',
  // Far ear
  'M127 54 C129 42 132 31 135 21 C128 29 123 40 121 50',
  // Eye
  'M91 86 C95 81 102 80 106 83 C103 88 96 90 91 86 Z',
  // Nostril
  'M46 135 C42 138 42 143 46 145',
  // Cheek
  'M99 106 C109 111 116 118 117 128',
  // Mane strands
  'M127 58 C140 72 150 92 156 116 C161 136 168 152 178 164',
  'M121 40 C137 50 151 66 160 86 C167 102 175 114 188 120',
  'M134 92 C145 108 152 128 160 152 C163 162 167 170 172 176',
];

type Props = {
  className?: string;
  /** Animate the strokes drawing themselves */
  draw?: boolean;
  duration?: number;
  strokeWidth?: number;
};

export function HorseHead({ className, draw = false, duration = 1.1, strokeWidth = 1.4 }: Props) {
  return (
    <svg
      viewBox="0 0 200 210"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {HORSE_PATHS.map((d, i) =>
        draw ? (
          <motion.path
            key={i}
            d={d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: {
                duration: i === 0 ? duration : duration * 0.45,
                ease: EASE_IN_OUT,
                delay: i === 0 ? 0 : duration * 0.55 + i * 0.05,
              },
              opacity: { duration: 0.2, delay: i === 0 ? 0 : duration * 0.55 + i * 0.05 },
            }}
          />
        ) : (
          <path key={i} d={d} />
        ),
      )}
    </svg>
  );
}
