import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD36-F_B7XfyPNNAQq3quWRVeC_2CR5pP4",
  authDomain: "codexacademy-35aa6.firebaseapp.com",
  projectId: "codexacademy-35aa6",
  storageBucket: "codexacademy-35aa6.firebasestorage.app",
  messagingSenderId: "270913346870",
  appId: "1:270913346870:web:dbe1e815f1b558d5279777",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
