import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const root = document.getElementById('root');
const snapshot = document.getElementById('page-data');
const initialContent = snapshot && JSON.parse(snapshot.textContent);
const app = <React.StrictMode><App initialContent={initialContent} /></React.StrictMode>;
if (snapshot && !location.hash.startsWith('#/')) hydrateRoot(root, app);
else createRoot(root).render(app);
