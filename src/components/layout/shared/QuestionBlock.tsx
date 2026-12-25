import React, { useRef } from 'react';
import { useRevealClass } from '../../../hooks/motion';
import { Tangle } from './Tangle';
import './QuestionBlock.css';

export interface QuestionBlockProps {
  title: string;
  faqs: readonly (readonly [question: string, answer: string])[];
  openFirst?: boolean;
  /** Which line drawing to show under the title. Without it, a large question mark is drawn. */
  tangle?: number;
}

/** Title with a line drawing on the left, expandable questions on the right. */
export const QuestionBlock: React.FC<QuestionBlockProps> = ({ title, faqs, openFirst = false, tangle }) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div className={`qa ${useRevealClass(ref)}`} ref={ref}>
      <div className="qa-side">
        <h2>{title}</h2>
        {tangle === undefined ? (
          <svg className="qa-mark" viewBox="0 0 220 260" fill="none" aria-hidden="true">
            <path
              className="qa-mark-line"
              d="M16 104C10 50 74 40 72 86C70 126 24 120 36 78C52 18 152 -4 186 46C216 96 166 126 134 146C112 160 108 174 108 196"
              pathLength={1}
            />
            <circle className="qa-mark-dot" cx="108" cy="236" r="14" />
          </svg>
        ) : <Tangle index={tangle} />}
      </div>
      <div className="qa-list">
        {faqs.map(([question, answer], i) => (
          <details className="qa-item" key={question} open={openFirst && i === 0} style={{ '--i': i } as React.CSSProperties}>
            <summary><h3>{question}</h3><span className="qa-icon" aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
};

export default QuestionBlock;
