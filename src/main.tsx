import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { LanguageProvider } from './context/LanguageContext';
import { ApiKeyProvider } from './context/ApiKeyContext';
import { initGA } from './lib/analytics';
import './index.css';

// Initialize Analytics & Traction Telemetry
initGA();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <ApiKeyProvider>
        <App />
      </ApiKeyProvider>
    </LanguageProvider>
  </StrictMode>,
);
