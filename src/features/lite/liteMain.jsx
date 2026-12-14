import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import './a11y.css';
import LiteApp from './LiteApp.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LiteApp />
  </StrictMode>
);
