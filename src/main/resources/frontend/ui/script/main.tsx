import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './component/App';
import '@style/main.less';

createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
