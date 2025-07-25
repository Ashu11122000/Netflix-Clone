import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './app.js';
import { FirebaseContext } from './context/firebase';
import { app, auth, db } from './lib/firebase.prod';
import { GlobalStyles } from './global-styles'; // ✅ Named import

const root = createRoot(document.getElementById('root'));

root.render(
  <FirebaseContext.Provider value={{ app, auth, db }}>
    <GlobalStyles />
    <App />
  </FirebaseContext.Provider>
);
