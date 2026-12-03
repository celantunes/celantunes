import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const container = document.getElementById('root');
const root = createRoot(container);

// Evita que o navegador restaure o scroll em reloads: cada rota começa no topo
// (âncoras continuam funcionando normalmente).
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

root.render(<App />);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
