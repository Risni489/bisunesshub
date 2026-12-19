
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDcAqs9RDuV0gows1jFUKqUTXGFnsQNeyw",
  authDomain: "bisuness-hub.firebaseapp.com",
  projectId: "bisuness-hub",
  storageBucket: "bisuness-hub.firebasestorage.app",
  messagingSenderId: "812628276445",
  appId: "1:812628276445:web:5c59c0edd433634ea0d734",
  measurementId: "G-LV7R2XVWM3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Authentication
const auth = getAuth(app);

// Cloud Firestore Database
const db = getFirestore(app);

// Export Firebase services
export { app, auth, db };

console.log("Bisuness Hub Firebase Connected!");
