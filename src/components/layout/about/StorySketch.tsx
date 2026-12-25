import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { usePrefersReducedMotion } from '../../../hooks/motion';
import './StorySketch.css';

gsap.registerPlugin(useGSAP);

interface Scene {
  name: string;
  /** Lines in the order the pencil draws them. */
  lines: string[];
  /** Colour shapes under the lines; they appear once the drawing takes shape. */
  fills: React.ReactNode;
}

const circle = (x: number, y: number, r: number) => `M${x} ${y - r}a${r} ${r} 0 1 1 -.1 0`;
const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1 -${r} -${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r} -${r}`;

const HEART = 'M488 178C450 152 466 122 488 142C510 122 526 152 488 178Z';
const FLAG = 'M500 206V104L566 126L500 150';
const ARROW = 'M290 122L352 296L290 262L228 296Z';

/** Same order as the strengths in AboutStory. */
const SCENES: Scene[] = [
  {
    name: 'Strategy',
    lines: [
      circle(226, 248, 104),
      'M226 162V176M312 248H298M226 334V320M140 248H154',
      'M266 188L246 268L186 308L206 228Z',
      'M330 262C384 292 420 330 448 292C478 250 402 226 440 206C462 196 482 204 500 206',
      FLAG,
    ],
    fills: (
      <>
        <circle className="sk-fill" cx="226" cy="248" r="104" fill="#fff" />
        <circle className="sk-fill" cx="226" cy="248" r="76" fill="#d5f1ef" />
        <g className="sk-fill"><g className="sk-needle"><path d="M266 188L246 268L206 228Z" fill="#00a99d" /><path d="M186 308L246 268L206 228Z" fill="#2178a7" /></g></g>
        <path className="sk-fill" d="M500 104L566 126L500 150Z" fill="#ffe021" />
      </>
    ),
  },
  {
    name: 'Social Media',
    lines: [
      box(244, 74, 152, 312, 26),
      'M300 96H340',
      circle(320, 214, 34),
      'M311 198L336 214L311 230Z',
      'M264 330L300 288L328 316L348 298L376 330',
      `${box(440, 100, 96, 92, 22)}`,
      HEART,
      `${box(100, 234, 112, 74, 20)}M126 260H186M126 282H164`,
    ],
    fills: (
      <>
        <rect className="sk-fill" x="244" y="74" width="152" height="312" rx="26" fill="#2178a7" />
        <rect className="sk-fill" x="256" y="112" width="128" height="244" rx="10" fill="#d5f1ef" />
        <path className="sk-fill" d="M256 338L300 288L328 316L348 298L384 338V346a10 10 0 0 1 -10 10H266a10 10 0 0 1 -10 -10Z" fill="#00a99d" />
        <circle className="sk-fill" cx="320" cy="214" r="34" fill="#fff" />
        <rect className="sk-fill" x="440" y="100" width="96" height="92" rx="22" fill="#fff" />
        <g className="sk-beat"><path className="sk-fill" d={HEART} fill="#00a99d" /></g>
        <rect className="sk-fill" x="100" y="234" width="112" height="74" rx="20" fill="#ffe021" />
      </>
    ),
  },
  {
    name: 'SEO',
    lines: [
      box(110, 92, 380, 58, 29),
      'M146 121H262',
      box(132, 292, 56, 78, 8),
      box(212, 246, 56, 124, 8),
      box(292, 196, 56, 174, 8),
      circle(434, 254, 66),
      'M482 302L536 358',
      'M404 268L426 246L442 260L466 232',
    ],
    fills: (
      <>
        <rect className="sk-fill" x="110" y="92" width="380" height="58" rx="29" fill="#fff" />
        <circle className="sk-fill" cx="461" cy="121" r="18" fill="#ffe021" />
        <rect className="sk-fill" x="132" y="292" width="56" height="78" rx="8" fill="#a9dfe0" />
        <rect className="sk-fill" x="212" y="246" width="56" height="124" rx="8" fill="#2178a7" />
        <rect className="sk-fill" x="292" y="196" width="56" height="174" rx="8" fill="#00a99d" />
        <circle className="sk-fill" cx="434" cy="254" r="66" fill="#fff" />
      </>
    ),
  },
  {
    name: 'Branding',
    lines: [
      box(150, 78, 280, 280, 20),
      circle(290, 218, 112),
      'M150 218H430M290 78V358',
      ARROW,
      box(462, 78, 76, 76, 16),
      box(462, 180, 76, 76, 16),
      box(462, 282, 76, 76, 16),
    ],
    fills: (
      <>
        <rect className="sk-fill" x="150" y="78" width="280" height="280" rx="20" fill="#fff" />
        <circle className="sk-fill" cx="290" cy="218" r="112" fill="#e3f5f5" />
        <path className="sk-fill" d={ARROW} fill="#ffe021" />
        <rect className="sk-fill" x="462" y="78" width="76" height="76" rx="16" fill="#2178a7" />
        <rect className="sk-fill" x="462" y="180" width="76" height="76" rx="16" fill="#00a99d" />
        <rect className="sk-fill" x="462" y="282" width="76" height="76" rx="16" fill="#0d2a4a" />
      </>
    ),
  },
];

export interface StorySketchProps {
  active: number;
  /** Draw only while the section is on screen. */
  playing: boolean;
  /** Called a moment after a drawing is finished. */
  onDone: () => void;
}

/** A pencil that sketches one illustration per strength. */
export const StorySketch: React.FC<StorySketchProps> = ({ active, playing, onDone }) => {
  const root = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(() => {
    const scene = root.current?.querySelector<SVGGElement>('.sk-scene.is-active');
    const pencil = root.current?.querySelector<SVGGElement>('.sk-pencil');
    if (!scene || !pencil || !playing || reduced) return;

    const lines = Array.from(scene.querySelectorAll<SVGPathElement>('.sk-line'));
    const lengths = lines.map((line) => line.getTotalLength());
    const total = lengths.reduce((sum, length) => sum + length, 0);
    const tl = gsap.timeline({ onComplete: onDone });

    lines.forEach((line, i) => {
      const length = lengths[i];
      const from = line.getPointAtLength(0);
      const pen = { at: 0 };
      gsap.set(line, { strokeDasharray: `0 ${length + 10}`, opacity: 0 });
      tl.to(pencil, { x: from.x, y: from.y, duration: i ? 0.14 : 0.4, ease: 'power2.inOut' })
        .set(line, { opacity: 1 })
        .to(pen, {
          at: length,
          duration: Math.max(0.16, (length / total) * 2.6),
          ease: 'sine.inOut',
          onUpdate: () => {
            const point = line.getPointAtLength(pen.at);
            line.style.strokeDasharray = `${pen.at} ${length + 10}`;
            gsap.set(pencil, { x: point.x, y: point.y });
          },
        });
    });

    tl.from(scene.querySelectorAll('.sk-fill'), {
      scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.12, ease: 'back.out(1.5)',
    }, '>-0.7')
      .to(pencil, { x: 590, y: 400, duration: 0.7, ease: 'power3.inOut' }, '>-0.6')
      .to({}, { duration: 2.2 });
  }, { scope: root, dependencies: [active, playing, reduced, onDone], revertOnUpdate: true });

  return (
    <svg ref={root} className="sk" viewBox="0 0 640 456" role="img" aria-label={`Sketch for ${SCENES[active].name}`}>
      {SCENES.map(({ name, lines, fills }, i) => (
        <g key={name} className={`sk-scene${i === active ? ' is-active' : ''}`}>
          {fills}
          {lines.map((d) => <path className="sk-line" key={d} d={d} />)}
        </g>
      ))}
      <g className="sk-pencil" transform="translate(590 400)">
        <path d="M0 0L8 -26L24 -12Z" fill="#fbe3c0" />
        <path d="M0 0L3 -10L9 -5Z" fill="#071d35" />
        <path d="M8 -26L66 -92L82 -78L24 -12Z" fill="#00a99d" />
        <path d="M16 -19L74 -85L82 -78L24 -12Z" fill="#00857c" />
        <path d="M66 -92L74 -101C80 -107 96 -93 90 -87L82 -78Z" fill="#ffe021" />
      </g>
    </svg>
  );
};

export default StorySketch;
