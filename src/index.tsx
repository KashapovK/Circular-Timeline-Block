import React from 'react';
import { createRoot } from 'react-dom/client';
import CircularTimelineBlock from './modules/circular-timeline/CircularTimelineBlock';
import { demoData } from './modules/circular-timeline/demoData';
import '../styles/global.scss';

const root = createRoot(document.getElementById('root')!);
root.render(
  <>
    <CircularTimelineBlock sliders={[demoData]} />
  </>
);
