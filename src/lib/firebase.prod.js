// src/lib/firebase.prod.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDOtPaT5GEZ5J0p1tlWWQrigAMvrlYVmyI",
  authDomain: "netflix-6d88c.firebaseapp.com",
  projectId: "netflix-6d88c",
  storageBucket: "netflix-6d88c.appspot.com",
  messagingSenderId: "511364600064",
  appId: "1:511364600064:web:298a8d14d79c8f22c5a3e5",
  measurementId: "G-XV8NB7W8MX"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
