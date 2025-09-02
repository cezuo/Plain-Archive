import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAb6cayz_1xRITYSLYaoAwTCmTD7thm7gk",
  authDomain: "lain-shop.firebaseapp.com",
  projectId: "lain-shop",
  storageBucket: "lain-shop.firebasestorage.app",
  messagingSenderId: "293790055758",
  appId: "1:293790055758:web:eb4495415663a28936721f",
  measurementId: "G-Q00E2YEH7Q"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
