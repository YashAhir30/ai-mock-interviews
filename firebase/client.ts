// Import the functions you need from the SDKs you need
import { initializeApp,getApp,getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDtyMQjigBwgE60r483S0RTFp1YUV3NMDc",
  authDomain: "prepwise-84918.firebaseapp.com",
  projectId: "prepwise-84918",
  storageBucket: "prepwise-84918.firebasestorage.app",
  messagingSenderId: "803677868545",
  appId: "1:803677868545:web:cd813ea0bb571a6a74e600",
  measurementId: "G-LGLRSZXVPK"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig):getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);