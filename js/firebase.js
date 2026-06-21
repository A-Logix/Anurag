// Firebase App
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

// Authentication
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Firestore
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBr-xqID_LFDUV94NUiuyI8KpzrIcTrP6Q",
  authDomain: "anurag-7a86e.firebaseapp.com",
  projectId: "anurag-7a86e",
  storageBucket: "anurag-7a86e.firebasestorage.app",
  messagingSenderId: "316520561379",
  appId: "1:316520561379:web:60cbe83cf09eb49cf663d6",
  measurementId: "G-EH35QDBPE1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
const auth = getAuth(app);
const db = getFirestore(app);

// Export
export { auth, db };