import React, { useEffect, useRef } from 'react';
import type { CSSProperties, RefObject } from 'react';
import { useInView, usePrefersReducedMotion } from '../../../hooks/motion';
import './HeroShowcase.css';

/*
 * Growth spiral: service cards climb a 3D spiral around a line that ends in the logo's yellow arrow.
 * Scrolling turns the spiral. Lengths are in cqw (1% of the visual's width), so it scales as one.
 */
const RADIUS = 34;
const STEP_ANGLE = 62;
const STEP_RISE = 21;
const HALF = 4; // Eight cards: each service appears twice, so the spiral never runs out.
const LINE_RADIUS = 15;
const DWELL_MS = 2600;

/** Services passed while the hero is scrolled: from the first card to the fourth. */
const SCROLL_STEPS = 3;

const rad = (deg: number) => (deg * Math.PI) / 180;
const wrap = (k: number) => ((((k + HALF) % (HALF * 2)) + HALF * 2) % (HALF * 2)) - HALF;

const camera = (tiltX = -7, tiltY = 0) => `perspective(170cqw) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;

/**
 * Position of a card that is `k` steps from the front. Positive steps are higher up.
 * Each card has its own camera and z-index: in one shared 3D space, browsers cut pieces out of crossing cards.
 */
const cardPose = (k: number, view = camera()): CSSProperties => {
  const angle = k * STEP_ANGLE;
  const x = Math.sin(rad(angle)) * RADIUS;
  const z = Math.cos(rad(angle)) * RADIUS;
  return {
    transform: `${view} translate3d(${x.toFixed(2)}cqw, ${(-k * STEP_RISE).toFixed(2)}cqw, ${z.toFixed(2)}cqw) rotateY(${angle.toFixed(2)}deg)`,
    zIndex: Math.round(z),
    '--fade': Math.min(1, Math.max(0, 3.1 - Math.abs(k))).toFixed(3),
  } as CSSProperties;
};

const TOP = 40;
const BOTTOM = -58;

/** The centre line as two paths, so the half behind the axis can be drawn paler. */
const linePaths = (progress: number): [back: string, front: string] => {
  const out = ['', ''];
  let last = -1;
  let previous = '';
  for (let y = BOTTOM; y <= TOP; y += 1.5) {
    // The coil tightens into a straight line at the top, where the arrow sits.
    const radius = LINE_RADIUS * Math.min(1, Math.max(0, (TOP - 5 - y) / 26));
    const a = rad((y / STEP_RISE - progress) * STEP_ANGLE * 2);
    const point = `${(Math.sin(a) * radius).toFixed(2)} ${(-y - Math.cos(a) * radius * 0.22).toFixed(2)}`;
    const side = Math.cos(a) >= 0 ? 1 : 0;
    out[side] += side === last ? `L${point}` : `M${previous || point}L${point}`;
    last = side;
    previous = point;
  }
  return [out[0], out[1]];
};

const ART: { name: string; text: string; tone: string; base: React.ReactNode; pop: React.ReactNode }[] = [
  {
    name: 'Digital Marketing',
    text: 'Ads, email and landing pages',
    tone: 'blue',
    base: (
      <>
        <path d="M118 34C140 48 140 90 118 104M136 20C168 42 168 96 136 118M154 6C196 36 196 102 154 132" stroke="#8fd6f2" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M46 88L62 130C64 136 82 136 80 128L70 88Z" fill="#0d3f63" />
      </>
    ),
    pop: (
      <>
        <path d="M34 48H58V92H34C14 92 14 48 34 48Z" fill="#35d7d0" />
        <path d="M58 48L108 16V124L58 92Z" fill="#fff" />
        <path d="M58 70H108V124L58 92Z" fill="#d3e9f4" />
        <ellipse cx="108" cy="70" rx="11" ry="54" fill="#071d35" />
        <ellipse cx="110" cy="70" rx="5" ry="22" fill="#35d7d0" />
      </>
    ),
  },
  {
    name: 'Social Media Marketing',
    text: 'Posts, reels and replies',
    tone: 'teal',
    base: (
      <>
        <rect x="58" y="2" width="84" height="136" rx="16" fill="#071d35" />
        <rect x="64" y="8" width="72" height="124" rx="11" fill="#bdf0ea" />
        <path d="M64 104L88 72L106 94L120 80L136 100V121C136 127 131 132 125 132H75C69 132 64 127 64 121Z" fill="#2178a7" />
        <circle cx="116" cy="38" r="11" fill="#fff" />
      </>
    ),
    pop: (
      <>
        <circle cx="100" cy="72" r="22" fill="#fff" />
        <path d="M93 60L113 72L93 84Z" fill="#071d35" />
        <path d="M150 24H186C193 24 197 28 197 35V57C197 64 193 68 186 68H170L158 79V68H150C143 68 139 64 139 57V35C139 28 143 24 150 24Z" fill="#fff" />
        <path d="M168 60C146 46 156 31 168 40C180 31 190 46 168 60Z" fill="#00a99d" />
        <path d="M12 86H50C56 86 60 90 60 96V110C60 116 56 120 50 120H42L32 130V120H12C6 120 2 116 2 110V96C2 90 6 86 12 86Z" fill="#c9f3ef" />
        <path d="M14 98H48M14 108H36" stroke="#071d35" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: 'SEO & Search Growth',
    text: 'Found on Google and Maps',
    tone: 'navy',
    base: (
      <>
        <rect x="14" y="8" width="172" height="28" rx="14" fill="#fff" />
        <path d="M32 22H104" stroke="#2178a7" strokeWidth="6" strokeLinecap="round" />
        <rect x="14" y="48" width="150" height="26" rx="8" fill="#35d7d0" />
        <path d="M28 61H112" stroke="#071d35" strokeWidth="6" strokeLinecap="round" />
        <rect x="14" y="82" width="150" height="24" rx="8" fill="#1d4567" />
        <rect x="14" y="114" width="150" height="24" rx="8" fill="#1d4567" />
        <path d="M28 94H92M28 126H78" stroke="#7fa9c4" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
    pop: (
      <>
        <path d="M166 104L188 132" stroke="#00a99d" strokeWidth="15" strokeLinecap="round" />
        <circle cx="144" cy="76" r="35" fill="#e2f8f6" stroke="#fff" strokeWidth="9" />
        <path d="M128 94V80M143 94V68M158 94V56" stroke="#2178a7" strokeWidth="9" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: 'Brand Growth & Creative',
    text: 'Logo, identity and website',
    tone: 'white',
    base: (
      <>
        <rect x="16" y="10" width="112" height="126" rx="10" fill="#e6f4f6" />
        <path d="M16 73H128M72 10V136M16 136L128 10M16 10L128 136" stroke="#b4d5de" strokeWidth="1.5" />
        <circle cx="72" cy="73" r="45" fill="none" stroke="#b4d5de" strokeWidth="1.5" />
        <rect x="138" y="10" width="46" height="36" rx="8" fill="#2178a7" />
        <rect x="138" y="55" width="46" height="36" rx="8" fill="#00a99d" />
        <rect x="138" y="100" width="46" height="36" rx="8" fill="#071d35" />
      </>
    ),
    pop: (
      <>
        <path d="M72 26L106 114L72 96L38 114Z" fill="#071d35" />
        <path d="M72 26V96L38 114Z" fill="#2178a7" />
        <path d="M124 118L176 58L192 72L140 132L120 138Z" fill="#35d7d0" />
        <path d="M176 58L184 49C190 43 206 57 200 63L192 72Z" fill="#071d35" />
        <path d="M124 118L140 132L120 138Z" fill="#071d35" />
      </>
    ),
  },
];

const CARDS = [...ART, ...ART];

/** `trackRef` is the taller wrapper the hero is pinned inside; its scroll position turns the spiral. */
export const HeroShowcase: React.FC<{ trackRef: RefObject<HTMLElement | null> }> = ({ trackRef }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef({ current: 0, base: 0 });
  const [inView] = useInView(rootRef);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!inView || reduced || !track || !stage) return;
    const cards = stage.querySelectorAll<HTMLElement>('.gs-card');
    const line = stage.querySelector<SVGSVGElement>('.gs-line')!;
    const [back, front] = line.querySelectorAll('path');
    const state = progressRef.current;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;
    let last = performance.now();
    let lastScroll = window.scrollY;
    let idleSince = last;

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      tilt.tx = event.clientX / window.innerWidth - 0.5;
      tilt.ty = event.clientY / window.innerHeight - 0.5;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (window.scrollY !== lastScroll) {
        lastScroll = window.scrollY;
        idleSince = now;
      } else if (now - idleSince > DWELL_MS) {
        state.base += 1; // Turns by itself while the visitor is not scrolling.
        idleSince = now;
      }

      const travel = Math.max(track.offsetHeight - window.innerHeight, window.innerHeight * 0.8);
      const raw = Math.min(1, Math.max(0, -track.getBoundingClientRect().top / travel)) * SCROLL_STEPS;
      // Ease within each step, so every service pauses at the front.
      const part = raw % 1;
      const target = state.base + Math.floor(raw) + part * part * (3 - 2 * part);

      state.current += (target - state.current) * (1 - Math.exp(-dt * 5));
      tilt.x += (tilt.tx - tilt.x) * (1 - Math.exp(-dt * 4));
      tilt.y += (tilt.ty - tilt.y) * (1 - Math.exp(-dt * 4));

      const view = camera(-7 - tilt.y * 10, tilt.x * 16);
      line.style.transform = view;
      cards.forEach((card, i) => {
        for (const [name, value] of Object.entries(cardPose(wrap(i - state.current), view))) card.style.setProperty(name === 'zIndex' ? 'z-index' : name, String(value));
      });
      const paths = linePaths(state.current);
      back.setAttribute('d', paths[0]);
      front.setAttribute('d', paths[1]);
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onPointer);
      cancelAnimationFrame(frame);
    };
  }, [inView, reduced, trackRef]);

  const [back, front] = linePaths(0);

  return (
    <div className="gs-root" ref={rootRef} aria-hidden="true">
      <div className="gs-stage" ref={stageRef}>
          <svg className="gs-line" viewBox="-50 -60 100 120" fill="none" style={{ transform: camera() }}>
            <path className="gs-line-back" d={back} />
            <path className="gs-line-front" d={front} />
            <g transform={`translate(0 ${-TOP})`}><path className="gs-tip" d="M0-11L8 5L0 2L-8 5Z" /></g>
          </svg>
          {CARDS.map(({ name, text, tone, base, pop }, i) => (
            <div className={`gs-card gs-card--${tone}`} key={i} style={cardPose(wrap(i))}>
              <div className="gs-face">
                <svg viewBox="0 0 200 142">{base}</svg>
                <b>{name}</b>
                <span>{text}</span>
              </div>
              <svg className="gs-pop" viewBox="0 0 200 142">{pop}</svg>
              <div className="gs-back"><svg viewBox="-12 -14 24 24"><path d="M0-11L8 5L0 2L-8 5Z" /></svg></div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default HeroShowcase;
