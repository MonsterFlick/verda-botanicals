import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { AutoRecorder } from './components/AutoRecorder.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <AutoRecorder />
  </StrictMode>
);
