import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-600.css';
import '@fontsource/barlow-semi-condensed/latin-600.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Works with no signal once it has been opened online. Some private windows refuse; the app still runs online.
if (!import.meta.env.DEV && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
