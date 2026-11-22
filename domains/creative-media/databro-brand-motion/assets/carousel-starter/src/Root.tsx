import React from 'react';
import { Still } from 'remotion';
import { CoverBoardB, CoverSceneA, Slide02, Slide03, Slide04, Slide05, Slide06, Slide07, Slide08 } from './example-vector-database';
import { TableA, TableB, TableC, TableD, TableE, TableF } from './ref-tables';
import { CHARTS } from './ref-charts';

/**
 * One Still per slide. For a new post, write src/post.tsx from the example's patterns and
 * register its slides here (keep the ids Slide01..SlideNN and ReelCover). The Table* and Chart*
 * stills re-render the reference sheets in assets/brand-kit/references/ink-fill/.
 */
export const Root: React.FC = () => (
  <>
    <Still id="Slide01" component={CoverSceneA} width={1080} height={1350} />
    <Still id="Slide01B" component={CoverBoardB} width={1080} height={1350} />
    {[Slide02, Slide03, Slide04, Slide05, Slide06, Slide07, Slide08].map((S, i) => (
      <Still key={i} id={`Slide0${i + 2}`} component={S} width={1080} height={1350} />
    ))}
    <Still id="ReelCover" component={CoverSceneA} defaultProps={{ format: 'reel' as const }} width={1080} height={1920} />
    <Still id="ReelCoverB" component={CoverBoardB} defaultProps={{ format: 'reel' as const }} width={1080} height={1920} />
    {[TableA, TableB, TableC, TableD, TableE, TableF].map((T, i) => (
      <Still key={`t${i}`} id={`Table${'ABCDEF'[i]}`} component={T} width={1080} height={1350} />
    ))}
    {CHARTS.map((Ch, i) => (
      <Still key={`c${i}`} id={`Chart${String(i + 1).padStart(2, '0')}`} component={Ch} width={1080} height={1350} />
    ))}
  </>
);
