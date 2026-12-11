import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root')!;

// Pages are pre-rendered to static HTML at build time (see scripts/prerender.mjs)
// so crawlers and AI tools can read them without running JavaScript.
// When that markup is present, hydrate it instead of rendering from scratch.
if (container.hasChildNodes()) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
