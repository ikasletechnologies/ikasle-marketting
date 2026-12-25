import React, { useRef } from 'react';
import { Rocket } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { splitReveal } from '../../../lib/splitReveal';
import { useGSAP } from '@gsap/react';
import step1 from '../../../assets/journey-1.png';
import step2 from '../../../assets/journey-2.png';
import step3 from '../../../assets/journey-3.png';
import step4 from '../../../assets/journey-4.png';
import step5 from '../../../assets/journey-5.png';
import step6 from '../../../assets/journey-6.png';
import step7 from '../../../assets/journey-7.png';
import './JourneySection.css';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

interface JourneyStep {
  image: string;
  /** Image size in pixels, so the staircase has its final shape before the images load. */
  size: [width: number, height: number];
  title: string;
  copy: string;
}

const STEPS: JourneyStep[] = [
  { image: step1, size: [410, 332], title: 'Understand Your Audience', copy: 'Know who they are, what they need, and what motivates them.' },
  { image: step2, size: [452, 224], title: 'Build Your Brand Presence', copy: 'Create a strong identity and show up where your audience is.' },
  { image: step3, size: [392, 324], title: 'Create Valuable Content', copy: 'Educate, entertain, and solve real problems with the right content.' },
  { image: step4, size: [360, 300], title: 'Attract & Engage Traffic', copy: 'Use the right channels — SEO, social media, email, and ads.' },
  { image: step5, size: [324, 252], title: 'Convert Leads to Customers', copy: 'Make it easy for people to take action and choose you.' },
  { image: step6, size: [300, 248], title: 'Keep Growing', copy: 'Analyze, optimize and improve with data and feedback.' },
  { image: step7, size: [584, 544], title: 'Achieve Long-Term Success', copy: 'Build a sustainable brand, more customers and bigger dreams.' },
];

const FLOW = ['Plan', 'Create', 'Engage', 'Grow', 'Succeed'];

export const JourneySection: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Section header.
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: '.jr-header', start: 'top 85%', once: true },
      });
      SplitText.create('.jr-title', {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) => splitReveal(self.lines, { yPercent: 115, duration: 1.1, stagger: 0.14, ease: 'expo.out' }, tl),
      });
      tl.from('.jr-subtitle', { opacity: 0, y: 18, duration: 0.9 }, 0.4)
        .from('.jr-rule', { scaleX: 0, transformOrigin: '0% 50%', duration: 0.9, ease: 'expo.out' }, 0.7);
    });

    // Desktop: the arrow climbs the staircase as you scroll, and each step stands up when it arrives.
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1101px)', () => {
      const track = root.current;
      const section = track?.querySelector<HTMLElement>('.journey');
      const wrap = track?.querySelector<HTMLElement>('.jr-steps');
      const svg = track?.querySelector<SVGSVGElement>('.jr-path');
      const line = track?.querySelector<SVGPathElement>('.jr-path-line');
      const base = track?.querySelector<SVGPathElement>('.jr-path-base');
      const arrow = track?.querySelector<SVGGElement>('.jr-arrow');
      if (!track || !section || !wrap || !svg || !line || !base || !arrow) return;

      const steps = Array.from(wrap.querySelectorAll<HTMLElement>('.jr-step'));
      const climb = { at: 0 }; // Step number the arrow has reached; 1.5 is halfway between steps 2 and 3.
      let stops: number[] = []; // Distance along the path to each step.

      const place = () => {
        const i = Math.min(steps.length - 1, Math.floor(climb.at));
        const next = stops[Math.min(steps.length - 1, i + 1)];
        const distance = stops[i] + (next - stops[i]) * (climb.at - i);
        const total = line.getTotalLength();
        line.style.strokeDasharray = `${distance} ${total + 1}`;
        const p = line.getPointAtLength(distance);
        const before = line.getPointAtLength(Math.max(0, distance - 6));
        const angle = (Math.atan2(p.y - before.y, p.x - before.x) * 180) / Math.PI + 90;
        arrow.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${angle})`);
        steps.forEach((step, n) => step.classList.toggle('is-current', n === Math.round(climb.at)));
      };

      const layout = () => {
        // The section can only stay pinned if it fits; its top padding may slide under the header.
        const top = Math.min(80, window.innerHeight - section.offsetHeight);
        track.classList.toggle('is-pinned', top >= 84 - parseFloat(getComputedStyle(section).paddingTop));
        section.style.setProperty('--jr-top', `${top}px`);
        svg.setAttribute('viewBox', `0 0 ${wrap.offsetWidth} ${wrap.offsetHeight}`);
        // The line runs just above the cards. offsetTop ignores the transforms used by the animation.
        const points = steps.map((el) => [el.offsetLeft + el.offsetWidth / 2, el.offsetTop - 20]);
        let d = `M ${steps[0].offsetLeft + 6} ${points[0][1] + 6} L ${points[0][0]} ${points[0][1]}`;
        line.setAttribute('d', d);
        stops = [line.getTotalLength()];
        for (let i = 1; i < points.length; i++) {
          const [x0, y0] = points[i - 1];
          const [x1, y1] = points[i];
          const dx = (x1 - x0) * 0.5;
          // The last stretch ends pointing straight up.
          d += i === points.length - 1
            ? ` C ${x0 + dx} ${y0}, ${x1} ${y1 + 90}, ${x1} ${y1}`
            : ` C ${x0 + dx} ${y0}, ${x1 - dx} ${y1}, ${x1} ${y1}`;
          line.setAttribute('d', d);
          stops.push(line.getTotalLength());
        }
        base.setAttribute('d', d);
        place();
      };
      layout();

      const pinned = () => track.classList.contains('is-pinned');
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: track,
          start: () => (pinned() ? 'top 55%' : 'center 95%'),
          end: () => (pinned() ? 'bottom bottom' : 'bottom 85%'),
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
      steps.forEach((step, i) => {
        const q = gsap.utils.selector(step);
        if (i > 0) tl.to(climb, { at: i, duration: 1, ease: 'power1.inOut', onUpdate: place }, i - 0.6);
        // Unreached steps lie flat on the stairs.
        tl.fromTo(step,
          { rotationX: 82, opacity: 0.45, transformPerspective: 1100, transformOrigin: '50% 100%' },
          { rotationX: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.5)' }, i)
          .from(q('.jr-art img'), { scale: 0.3, y: 50, duration: 0.6, ease: 'back.out(1.8)' }, i + 0.25)
          .from(q('.jr-badge'), { scale: 0, rotation: -180, duration: 0.5, ease: 'back.out(2.4)' }, i + 0.3);
      });

      // Reaching the top: sparks fly, the closing panel slides in and the rocket takes off.
      const summit = steps.length - 0.55;
      tl.fromTo('.jr-spark', { scale: 0, x: 0, y: 0, opacity: 1 }, {
        scale: 1,
        x: (i: number) => Math.cos((i / 12) * Math.PI * 2) * (70 + (i % 3) * 32),
        y: (i: number) => Math.sin((i / 12) * Math.PI * 2) * (60 + (i % 3) * 26),
        rotation: 200,
        duration: 0.6,
        ease: 'power2.out',
      }, summit)
        .to('.jr-spark', { opacity: 0, scale: 0.2, duration: 0.35 }, summit + 0.6)
        .from('.jr-closing', { rotationY: -70, x: 120, opacity: 0, transformPerspective: 1200, transformOrigin: '100% 50%', duration: 0.8, ease: 'power3.out' }, summit)
        .from('.jr-rocket-flight', { x: -50, y: 130, opacity: 0, duration: 0.8, ease: 'power3.out' }, summit + 0.25);

      ScrollTrigger.addEventListener('refreshInit', layout);
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', layout);
        track.classList.remove('is-pinned');
        steps.forEach((step) => step.classList.remove('is-current'));
      };
    });

    // Smaller screens: each step stands up as it enters.
    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 1100px)', () => {
      // Measured from the (positioned, untransformed) parent: a step that lies flat has its top edge much lower.
      const reveal = (el: HTMLElement) => gsap.timeline({
        scrollTrigger: { trigger: el.parentElement, start: () => `top+=${el.offsetTop} 88%`, once: true },
      });
      gsap.utils.toArray<HTMLElement>('.jr-step').forEach((step, i) => {
        const q = gsap.utils.selector(step);
        reveal(step)
          .from(step, { rotationX: 70, opacity: 0, transformPerspective: 900, transformOrigin: '50% 100%', duration: 0.9, delay: (i % 2) * 0.12, ease: 'back.out(1.4)' })
          .from(q('.jr-art img'), { scale: 0.4, y: 40, duration: 0.8, ease: 'back.out(1.8)' }, 0.3)
          .from(q('.jr-badge'), { scale: 0, rotation: -180, duration: 0.6, ease: 'back.out(2.4)' }, 0.4);
      });
      const closing = root.current?.querySelector<HTMLElement>('.jr-closing');
      if (closing) {
        reveal(closing)
          .from(closing, { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' })
          .from('.jr-rocket-flight', { x: -40, y: 80, opacity: 0, duration: 0.9, ease: 'power3.out' }, 0.2);
      }
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Idle: each illustration moves in its own way.
      const loop = { repeat: -1, yoyo: true, ease: 'sine.inOut' } as const;
      gsap.to('.jr-step--1 .jr-art-float', { x: 5, rotation: 2, duration: 2.4, ...loop });
      gsap.to('.jr-step--2 .jr-art-float', { y: -6, duration: 2, ...loop });
      gsap.to('.jr-step--3 .jr-art-float', { y: -5, rotation: -1.5, duration: 2.6, ...loop });
      gsap.to('.jr-step--4 .jr-art-float', { scale: 1.06, transformOrigin: '20% 60%', duration: 1.2, ...loop });
      gsap.to('.jr-step--5 .jr-art-float', { y: -5, x: -3, duration: 2.2, ...loop });
      gsap.to('.jr-step--6 .jr-art-float', { scaleY: 1.05, transformOrigin: '50% 100%', duration: 1.6, ...loop });
      gsap.to('.jr-step--7 .jr-art-float', { y: -7, duration: 2.8, ...loop });

      // Little extras that sit on top of the illustrations.
      gsap.fromTo('.jr-wave', { scale: 0.4, opacity: 0.6 }, { scale: 1.8, opacity: 0, duration: 2, ease: 'power1.out', repeat: -1, stagger: 0.65 });
      gsap.fromTo('.jr-click', { scale: 0.3, opacity: 0.8 }, { scale: 1.6, opacity: 0, duration: 1.4, ease: 'power1.out', repeat: -1, repeatDelay: 0.8 });
      gsap.fromTo('.jr-twinkle', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(3)', repeat: -1, yoyo: true, repeatDelay: 0.6, stagger: { each: 0.5, from: 'random' } });

      // Closing panel: the rocket hovers while the flow words light up one by one.
      gsap.to('.jr-rocket', { y: -6, x: 4, rotation: 4, duration: 1.6, ...loop });
      const flow = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
      gsap.utils.toArray<HTMLElement>('.jr-flow-word').forEach((word, i) => {
        flow.to(word, { color: '#0e9a98', y: -3, duration: 0.3, ease: 'power2.out' }, i * 0.45)
          .to(word, { color: '#51657b', y: 0, duration: 0.3, ease: 'power2.in' }, i * 0.45 + 0.45);
      });
    });

    // Hover: the illustration leans toward the pointer.
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover)', () => {
      const cleanups = gsap.utils.toArray<HTMLElement>('.jr-step').map((step) => {
        const art = step.querySelector<HTMLElement>('.jr-art');
        const badge = step.querySelector<HTMLElement>('.jr-badge');
        if (!art) return () => undefined;
        const rx = gsap.quickTo(art, 'rotationX', { duration: 0.6, ease: 'power3.out' });
        const ry = gsap.quickTo(art, 'rotationY', { duration: 0.6, ease: 'power3.out' });
        const sc = gsap.quickTo(art, 'scale', { duration: 0.6, ease: 'power3.out' });
        gsap.set(art, { transformPerspective: 700 });
        const move = (e: PointerEvent) => {
          const r = step.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 18);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 14);
        };
        const enter = () => { sc(1.08); gsap.to(badge, { scale: 1.15, duration: 0.4, ease: 'back.out(2.5)' }); };
        const leave = () => { rx(0); ry(0); sc(1); gsap.to(badge, { scale: 1, duration: 0.4, ease: 'power3.out' }); };
        step.addEventListener('pointermove', move);
        step.addEventListener('pointerenter', enter);
        step.addEventListener('pointerleave', leave);
        return () => {
          step.removeEventListener('pointermove', move);
          step.removeEventListener('pointerenter', enter);
          step.removeEventListener('pointerleave', leave);
        };
      });
      return () => cleanups.forEach((fn) => fn());
    });
  }, { scope: root });

  return (
    <div className="jr-track" ref={root}>
      <section className="journey" id="journey" aria-labelledby="journey-title">
        <div className="jr-inner">
          <header className="jr-header">
            <h2 id="journey-title" className="jr-title">
              <span>From Strategy to</span>
              <strong>Success</strong>
            </h2>
            <p className="jr-subtitle">
              The right marketing steps. The right growth.
              <br />
              Your success.
            </p>
            <span className="jr-rule" aria-hidden="true" />
          </header>

          <div className="jr-steps">
            <svg className="jr-path" aria-hidden="true" preserveAspectRatio="none">
              <defs>
                <linearGradient id="jrGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#1aa6b7" />
                  <stop offset="1" stopColor="#0d6fa8" />
                </linearGradient>
              </defs>
              <path className="jr-path-base" fill="none" stroke="#cfe6ec" strokeWidth="3" strokeLinecap="round" />
              <path className="jr-path-line" fill="none" stroke="url(#jrGradient)" strokeWidth="4" strokeLinecap="round" />
              <g className="jr-arrow"><path d="M0-24L17 9L0 2L-17 9Z" /></g>
            </svg>

            <ol className="jr-list">
              {STEPS.map((step, index) => (
                <li className={`jr-step jr-step--${index + 1}`} key={step.title} style={{ '--i': index } as React.CSSProperties}>
                  <div className="jr-art">
                    <div className="jr-art-float">
                      <img src={step.image} alt="" width={step.size[0]} height={step.size[1]} loading="lazy" />
                      {index === 3 && (
                        <>
                          <span className="jr-wave" aria-hidden="true" />
                          <span className="jr-wave" aria-hidden="true" />
                        </>
                      )}
                      {index === 4 && <span className="jr-click" aria-hidden="true" />}
                      {index === 6 && (
                        <>
                          <span className="jr-twinkle jr-twinkle--a" aria-hidden="true" />
                          <span className="jr-twinkle jr-twinkle--b" aria-hidden="true" />
                          <span className="jr-twinkle jr-twinkle--c" aria-hidden="true" />
                        </>
                      )}
                    </div>
                  </div>
                  {index === STEPS.length - 1 && (
                    <span className="jr-sparks" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i className="jr-spark" key={i} />)}</span>
                  )}
                  <span className="jr-badge" aria-hidden="true">{index + 1}</span>
                  <h3 className="jr-step-title">{step.title}</h3>
                  <p className="jr-step-copy">{step.copy}</p>
                </li>
              ))}
            </ol>

            <div className="jr-closing">
              <span className="jr-rocket-flight"><Rocket className="jr-rocket" size={62} strokeWidth={1.4} aria-hidden="true" /></span>
              <span className="jr-closing-divider" aria-hidden="true" />
              <div className="jr-closing-body">
                <h3>
                  <span>Better Marketing.</span>
                  <span>Bigger Growth.</span>
                </h3>
                <ul className="jr-flow" aria-label="Our approach">
                  {FLOW.map((word, i) => (
                    <li key={word}>
                      <span className="jr-flow-word">{word}</span>
                      {i < FLOW.length - 1 && <span className="jr-flow-arrow" aria-hidden="true">→</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JourneySection;
