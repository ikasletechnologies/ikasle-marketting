import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, MousePointerClick, PenTool, Search, Share2, Sparkles } from 'lucide-react';
import Magnet from '../../effects/Magnet';
import HeroShowcase from './HeroShowcase';
import { useCountUp, useInView, useInterval, usePrefersReducedMotion } from '../../../hooks/motion';
import { SectionLink } from '../shared/SectionLink';
import { CUSTOMERS_K, PROJECTS_K, yearsOfExperience } from '../../../lib/company';
import './HeroSection.css';

export interface HeroSectionProps {
  onStartJourney?: () => void;
  onExploreServices?: () => void;
  /** Opens an app section by name; used by the service quick links. */
  onNavigate?: (section: string) => void;
}

const ROTATING_WORDS = ['Brand Growth', 'Real Leads', 'Loyal Fans', 'More Sales'];

const QUICK_LINKS = [
  { label: 'Social Media', section: 'Social Media Marketing', Icon: Share2 },
  { label: 'SEO', section: 'SEO & Search Growth', Icon: Search },
  { label: 'Performance Ads', section: 'Digital Marketing', Icon: MousePointerClick },
  { label: 'Branding', section: 'Brand Growth & Creative', Icon: PenTool },
];

/** Same figures as the stats cards on the About page. */
const STATS = [
  { value: PROJECTS_K, suffix: 'K+', label: 'Projects delivered' },
  { value: CUSTOMERS_K, suffix: 'K+', label: 'Happy clients' },
  { value: yearsOfExperience(), suffix: '+', label: 'Years of experience' },
];

const Stat: React.FC<{ value: number; suffix: string; label: string; run: boolean }> = ({ value, suffix, label, run }) => {
  const n = useCountUp(value, run, 1400);
  return (
    <div className="hero-stat">
      <b>{n}<span>{suffix}</span></b>
      <small>{label}</small>
    </div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartJourney,
  onExploreServices,
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [inView, seen] = useInView(sectionRef);
  const reduced = usePrefersReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  const nextWord = useCallback(() => setWordIndex((i) => (i + 1) % ROTATING_WORDS.length), []);
  useInterval(nextWord, inView && !reduced ? 2600 : null);

  // Pin the hero below the header. If it is taller than the window, pin it once its end is visible.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const update = () => section.style.setProperty('--hero-top', `${Math.min(80, window.innerHeight - section.offsetHeight)}px`);
    const observer = new ResizeObserver(update);
    observer.observe(section);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="hero-track" ref={trackRef}>
      <section className="hero-section" id="home" aria-labelledby="home-hero-title" ref={sectionRef}>
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-blob hero-blob--teal" />
          <span className="hero-blob hero-blob--blue" />
          <span className="hero-blob hero-blob--sky" />
          <span className="hero-grid" />
        </div>

        <div className="hero-container">
          <div className="hero-content">
            <p className="hero-badge" style={{ '--i': 0 } as CSSProperties}>
              <span className="hero-badge-icon"><Sparkles /></span>
              Digital marketing agency in Coimbatore
            </p>

            <h1 className="hero-title" id="home-hero-title" style={{ '--i': 1 } as CSSProperties}>
              <span className="hero-title-line">Digital Marketing</span>
              <span className="hero-title-line">
                for{' '}
                <span className="hero-rotator" aria-hidden="true">
                  {ROTATING_WORDS.map((word, i) => (
                    <span key={word} className={`hero-rotator-word${i === wordIndex ? ' is-active' : ''}`}>
                      {word}.
                      {i === wordIndex && (
                        <svg className="hero-swoosh" viewBox="0 0 300 16" preserveAspectRatio="none">
                          <path d="M3 11 C70 3 150 2 297 8" pathLength={1} />
                        </svg>
                      )}
                    </span>
                  ))}
                </span>
                <span className="hero-sr-only">Brand Growth.</span>
              </span>
            </h1>

            <p className="hero-description" style={{ '--i': 2 } as CSSProperties}>
              Google Ads, social media, SEO and branding from one Coimbatore team, planned around real enquiries for your business.
            </p>

            <div className="hero-actions" style={{ '--i': 3 } as CSSProperties}>
              <Magnet
                padding={78}
                magnetStrength={4.8}
                maxOffset={11}
                exclusive
                axis="both"
                tilt={2.2}
                scale={1.015}
                spring={{ stiffness: 190, damping: 18, mass: 0.85 }}
                wrapperClassName="hero-magnet hero-magnet--primary"
                innerClassName="hero-magnet-inner"
                onActiveChange={undefined}
                style={undefined}
              >
                <SectionLink section="Services" className="hero-btn-primary" onOpen={onExploreServices}>
                  <span>Explore Services</span>
                  <ArrowRight size={19} className="hero-btn-arrow" />
                </SectionLink>
              </Magnet>

              <Magnet
                padding={70}
                magnetStrength={6}
                maxOffset={8}
                exclusive
                axis="both"
                tilt={1.5}
                scale={1.01}
                spring={{ stiffness: 180, damping: 19, mass: 0.9 }}
                wrapperClassName="hero-magnet hero-magnet--secondary"
                innerClassName="hero-magnet-inner"
                onActiveChange={undefined}
                style={undefined}
              >
                <SectionLink section="Contact" className="hero-btn-secondary" onOpen={onStartJourney}>
                  <span>Let’s Talk</span>
                  <ArrowUpRight size={18} className="hero-btn-arrow-up" />
                </SectionLink>
              </Magnet>
            </div>

            <nav className="hero-quick" aria-label="Popular services" style={{ '--i': 4 } as CSSProperties}>
              <span className="hero-quick-label">Popular:</span>
              {QUICK_LINKS.map(({ label, section, Icon }) => (
                <SectionLink
                  key={section}
                  section={section}
                  className="hero-chip"
                  onOpen={() => (onNavigate ? onNavigate(section) : onExploreServices?.())}
                >
                  <Icon aria-hidden="true" />
                  {label}
                </SectionLink>
              ))}
            </nav>

            <div className="hero-stats" style={{ '--i': 5 } as CSSProperties}>
              {STATS.map((s) => (
                <Stat key={s.label} {...s} run={seen} />
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <HeroShowcase trackRef={trackRef} />
          </div>
        </div>

        <div className="hero-scroll" aria-hidden="true">
          <span />
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
