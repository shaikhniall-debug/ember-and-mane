import { motion } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';
import { SITE } from '../config/site';
import { cn, useReducedMotion } from '../lib/hooks';
import { EASE_SILK, inViewOnce } from '../lib/motion';
import { HORSE_PATHS } from './HorseHead';

/* ==========================================================================
   PhotoFrame
   --------------------------------------------------------------------------
   Every image on the site goes through this component.

   TO USE A REAL PHOTO: put the file in /public/images/ and pass
     src="./images/your-photo.jpg"
   The `alt` text is already written for each slot — adjust it to describe
   your actual photo. Without `src`, a tasteful CSS/SVG placeholder is drawn,
   tinted with `tone` and sketched with `motif`.
   ========================================================================== */

export type Tone = 'gold' | 'dusk' | 'sage' | 'oat' | 'ember';
export type Motif = 'eye' | 'horse' | 'mane' | 'hoof' | 'moon' | 'field' | 'hands';

const TONES: Record<Tone, string> = {
  gold: 'radial-gradient(120% 90% at 62% 38%, #EBCB91 0%, #C69A5C 26%, #7A5633 58%, #2A211C 100%)',
  dusk: 'linear-gradient(165deg, #7C6070 0%, #4A3542 48%, #2A211C 100%)',
  sage: 'linear-gradient(172deg, #D3D5C4 0%, #A3AF99 42%, #6B7A64 100%)',
  oat: 'linear-gradient(170deg, #F0E8DB 0%, #DCCDB5 55%, #B9A487 100%)',
  ember: 'radial-gradient(110% 80% at 30% 20%, #E2B27A 0%, #A86F45 40%, #4A2E22 100%)',
};

type Props = {
  /** What photo belongs in this slot — shown as a small note while placeholders are on */
  label: string;
  alt: string;
  src?: string;
  tone?: Tone;
  motif?: Motif;
  shape?: 'rect' | 'arch';
  aspect?: string;
  caption?: ReactNode;
  className?: string;
  /** Matted clip-path + zoom on hover */
  interactive?: boolean;
  style?: CSSProperties;
  priority?: boolean;
};

export function PhotoFrame({
  label,
  alt,
  src,
  tone = 'oat',
  motif = 'horse',
  shape = 'rect',
  aspect = '4 / 5',
  caption,
  className,
  interactive = true,
  style,
  priority = false,
}: Props) {
  const reduce = useReducedMotion();
  const lightTone = tone === 'oat' || tone === 'sage';

  return (
    <motion.figure
      className={cn(
        'group relative isolate overflow-hidden',
        shape === 'arch' ? 'rounded-t-[999px]' : 'rounded-[3px]',
        className,
      )}
      style={{ aspectRatio: aspect, ...style }}
      initial={reduce ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={inViewOnce}
      transition={{ duration: 1.5, ease: EASE_SILK }}
    >
      <div className={cn('absolute inset-0', interactive && shape === 'rect' && 'frame-clip')}>
        <div className={cn('absolute inset-0', interactive && 'frame-zoom')}>
          {src ? (
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <div role="img" aria-label={alt} className="absolute inset-0" style={{ background: TONES[tone] }}>
              <MotifArt motif={motif} light={lightTone} />
            </div>
          )}
          <div className="vignette absolute inset-0" />
        </div>
      </div>

      {!src && SITE.showPhotoNotes && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute font-sans text-[0.625rem] uppercase leading-snug tracking-[0.18em]',
            shape === 'arch' ? 'inset-x-6 bottom-5 text-center' : 'left-4 top-4 max-w-[80%]',
            lightTone ? 'text-ink/60' : 'text-bone/70',
          )}
        >
          Photo · {label}
        </span>
      )}

      {caption && (
        <figcaption className="caption-slide absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/80 to-transparent px-5 pb-4 pt-12 text-sm text-bone">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}

/* Faint line sketches that hint at the intended photograph */
function MotifArt({ motif, light }: { motif: Motif; light: boolean }) {
  const stroke = light ? 'rgba(42,33,28,0.22)' : 'rgba(244,239,230,0.3)';
  const common = {
    fill: 'none',
    stroke,
    strokeWidth: 1,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    vectorEffect: 'non-scaling-stroke' as const,
  };

  if (motif === 'horse') {
    return (
      <svg viewBox="-20 -10 240 230" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {HORSE_PATHS.map((d, i) => (
          <path key={i} d={d} {...common} />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {motif === 'eye' && (
        <g {...common}>
          <path d="M22 106 C58 62 146 58 182 98 C146 132 62 140 22 106 Z" />
          <circle cx="102" cy="100" r="26" />
          <ellipse cx="102" cy="100" rx="15" ry="6.5" />
          <path d="M56 80 l-8 -12 M78 70 l-4 -13 M102 66 v-13 M126 68 l4 -13 M150 76 l8 -11" />
          <path d="M16 120 C60 152 150 150 190 116" strokeOpacity={0.5} />
          <circle cx="94" cy="92" r="3" />
        </g>
      )}
      {motif === 'mane' && (
        <g {...common}>
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${-10 + i * 18} 0 C ${30 + i * 16} 50, ${-10 + i * 20} 110, ${40 + i * 18} 200`} />
          ))}
        </g>
      )}
      {motif === 'hoof' && (
        <g {...common}>
          {[
            [70, 160],
            [120, 128],
            [74, 96],
            [124, 64],
            [78, 32],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(1.3)`}>
              <path d="M-6 9C-10 6-10 -2-8 -6c2-3 4-4 8-4s6 1 8 4c2 4 2 12-2 15" />
              <path d="M-3 8 0 0l3 8" />
            </g>
          ))}
        </g>
      )}
      {motif === 'moon' && (
        <g {...common}>
          <path d="M132 46 A44 44 0 1 0 150 118 A36 36 0 0 1 132 46 Z" />
          <path d="M0 160 C50 148 110 156 200 142" />
          <path d="M0 176 C70 168 130 174 200 164" strokeOpacity={0.6} />
          {[
            [40, 40],
            [170, 30],
            [160, 80],
            [30, 100],
          ].map(([x, y], i) => (
            <path key={i} d={`M${x - 3} ${y}h6M${x} ${y - 3}v6`} />
          ))}
        </g>
      )}
      {motif === 'field' && (
        <g {...common}>
          <path d="M0 128 C60 118 120 124 200 112" />
          <path d="M0 150 C80 142 140 148 200 138" strokeOpacity={0.6} />
          {[24, 64, 104, 144, 184].map((x) => (
            <path key={x} d={`M${x} ${112 + (200 - x) * 0.06}v40`} />
          ))}
          <path d="M14 132 L194 122 M14 146 L194 136" />
          <circle cx="150" cy="54" r="16" />
        </g>
      )}
      {motif === 'hands' && (
        <g {...common}>
          {/* a hand resting on a neck: soft curves of mane and palm */}
          <path d="M0 140 C40 110 90 96 200 90" />
          <path d="M0 160 C50 132 100 120 200 116" />
          <path d="M70 120 C78 96 96 84 118 84 C134 84 142 94 140 104 C138 114 126 118 112 118" />
          <path d="M84 102 C90 92 100 88 110 90 M92 112 C100 102 112 100 122 102" strokeOpacity={0.6} />
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M${120 + i * 12} 40 C ${126 + i * 12} 60, ${118 + i * 12} 74, ${128 + i * 12} 92`} strokeOpacity={0.55} />
          ))}
        </g>
      )}
    </svg>
  );
}
