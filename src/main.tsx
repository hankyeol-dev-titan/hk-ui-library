import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ToastProvider } from './ui';
import './styles/tokens.css';
import './styles/base.css';
import './demos/demos.css';
import './showcase/showcase.css';
import App from './showcase/App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
