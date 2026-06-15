import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBBdXyiXcFDV9agM6oGqyze_2gm-ZVlZ-U",
  authDomain: "quizsystem-e61a3.firebaseapp.com",
  projectId: "quizsystem-e61a3",
  storageBucket: "quizsystem-e61a3.firebasestorage.app",
  messagingSenderId: "1090557910271",
  appId: "1:1090557910271:web:4687231d932aa111bfc0ca",
  measurementId: "G-MJJC3MFHGH"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
