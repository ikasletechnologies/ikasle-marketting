import React from 'react';
import './Tangle.css';

// Each line starts as a scribble and leaves as a straight arrow: a messy problem getting a clear route.
const TANGLES = [
  'M4 44C30 4 62 8 52 38C44 62 22 54 34 32C48 6 92 10 84 42C78 66 56 58 70 36C88 12 120 36 150 36L248 36',
  'M4 20C40 70 20 4 44 14C70 26 30 66 58 62C86 56 52 8 82 10C112 14 78 62 108 56C132 50 134 36 160 36L248 36',
  'M4 36C4 8 44 8 44 36C44 64 20 62 22 38C24 8 72 8 72 36C72 64 48 62 50 38C52 8 100 8 100 36C100 64 76 62 78 40C82 20 120 36 150 36L248 36',
  'M4 58C60 60 96 6 62 8C30 10 44 66 84 60C122 52 104 6 76 22C52 38 110 36 150 36L248 36',
  'M4 12C44 8 100 30 76 54C58 70 28 48 48 30C72 10 128 22 110 48C98 64 82 44 104 38C120 35 140 36 160 36L248 36',
  'M4 40C14 10 36 10 36 36C36 62 60 62 60 36C60 10 84 10 84 36C84 58 104 58 108 44C112 35 140 36 160 36L248 36',
];

/** Decorative line. It draws itself when a parent changes from .is-waiting to .is-seen. */
export const Tangle: React.FC<{ index: number }> = ({ index }) => {
  const d = TANGLES[index % TANGLES.length];
  return (
    <svg className="tangle" viewBox="0 0 256 72" fill="none" aria-hidden="true">
      <path className="tangle-line" d={d} pathLength={1} />
      <path className="tangle-spark" d={d} pathLength={1} />
      <path className="tangle-head" d="M237 25L249 36L237 47" />
    </svg>
  );
};

export default Tangle;
