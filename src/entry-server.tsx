import { renderToString } from 'react-dom/server';
import App from './App.tsx';

export { ROUTES } from './App.tsx';
export * as data from './data/portfolioData';

export function render(path: string): string {
  return renderToString(<App initialPath={path} />);
}
