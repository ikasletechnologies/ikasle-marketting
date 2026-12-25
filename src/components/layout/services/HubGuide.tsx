import React, { useRef } from 'react';
import { Search } from 'lucide-react';
import { useCountUp, useRevealClass } from '../../../hooks/motion';
import { siteOrigin } from '../../../lib/siteOrigin';
import { ROUTES, isServiceSection } from '../../../routes';
import { SITE_NAME, getSectionMeta } from '../../../seo/meta';
import { QuestionBlock } from '../shared/QuestionBlock';
import { SectionLink } from '../shared/SectionLink';
import { Tangle } from '../shared/Tangle';
import { HUB_CONTENT, type HubContent } from './hubContent';
import './HubGuide.css';

const buildJsonLd = (section: string, c: HubContent, origin: string) => JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    // Only the category pages describe a single service.
    ...(section === 'Services' || !isServiceSection(section) ? [] : [{
      '@type': 'Service',
      name: section,
      serviceType: section,
      provider: { '@type': 'Organization', '@id': `${origin}/#organization`, name: SITE_NAME, url: origin },
      areaServed: 'India',
      url: origin + ROUTES[section],
      description: getSectionMeta(section).description,
    }]),
    {
      '@type': 'FAQPage',
      mainEntity: c.faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
    },
  ],
}).replace(/</g, '\\u003c');

export interface HubGuideProps {
  /** A key of HUB_CONTENT: Home, Services or one of the four category sections. */
  section: string;
  onNavigate: (section: string) => void;
}

/** The question types itself into a search bar, then the answer lights up beside a line that untangles into growth. */
const Answer: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reveal = useRevealClass(ref);
  const typed = useCountUp(question.length, reveal === 'is-seen', question.length * 42);
  return (
    <div className={`hub-guide-answer ${reveal}`} ref={ref}>
      <div className="hub-guide-answer-copy">
        <div className="hub-guide-ask">
          <Search size={24} aria-hidden="true" />
          <h2>
            {question.slice(0, typed)}
            {typed < question.length && <><i className="hub-guide-caret" /><span>{question.slice(typed)}</span></>}
          </h2>
        </div>
        <p>{answer}</p>
      </div>
      <svg className="hub-guide-growth" viewBox="0 0 420 330" fill="none" aria-hidden="true">
        <path
          pathLength={1}
          d="M12 262C20 180 110 170 112 240C114 310 40 318 48 250C58 170 170 176 166 250C162 312 96 306 110 250C128 190 214 204 222 256C228 300 176 296 190 258C214 206 330 230 378 70"
        />
        <g transform="translate(378 70) rotate(16.7)"><path className="hub-guide-tip" d="M0-44L30 16L0 4L-30 16Z" /></g>
      </svg>
    </div>
  );
};

const Route: React.FC<{ index: number; goal: string; target: string; why: string; onOpen: () => void }> = ({ index, goal, target, why, onOpen }) => {
  const ref = useRef<HTMLLIElement>(null);
  return (
    <li className={useRevealClass(ref)} ref={ref}>
      <h3>{goal}</h3>
      <Tangle index={index} />
      <div className="hub-guide-target">
        <SectionLink section={target} onOpen={onOpen}>{target}</SectionLink>
        <p>{why}</p>
      </div>
    </li>
  );
};

const Steps: React.FC<{ steps: [title: string, text: string][] }> = ({ steps }) => {
  const ref = useRef<HTMLOListElement>(null);
  return (
    <ol className={`hub-guide-steps ${useRevealClass(ref)}`} ref={ref}>
      {steps.map(([title, text], i) => (
        <li key={title} style={{ '--i': i } as React.CSSProperties}><h3>{title}</h3><p>{text}</p></li>
      ))}
    </ol>
  );
};

/** Direct answer, "where to start" routes, process and FAQs for the home, Services and category pages. */
export const HubGuide: React.FC<HubGuideProps> = ({ section, onNavigate }) => {
  const c = HUB_CONTENT[section];
  return (
    <section className="hub-guide" aria-label={`${section} guide`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: buildJsonLd(section, c, siteOrigin()) }} />
      <div className="hub-guide-inner">
        <Answer question={c.question} answer={c.answer} />

        <div>
          <h2>{c.guideTitle}</h2>
          <ul className="hub-guide-routes">
            {c.guide.map(([goal, target, why], i) => (
              <Route key={goal} index={i} goal={goal} target={target} why={why} onOpen={() => onNavigate(target)} />
            ))}
          </ul>
        </div>

        {c.steps && (
          <div>
            <h2>How We Work with You</h2>
            <Steps steps={c.steps} />
          </div>
        )}

        <QuestionBlock title={c.faqTitle ?? `${section} FAQs`} faqs={c.faqs} openFirst />
      </div>
    </section>
  );
};

export default HubGuide;
