// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// auth import -> step-1
import { getAuth } from "firebase/auth";
// firestore -> step 1
import { getFirestore } from "firebase/firestore";
// storage -> step-1
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
console.log("api", import.meta.env.VITE_FIREBASE_API_KEY);
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// auth -> step-2
const auth = getAuth(app);
// firestore -> step-2
const db = getFirestore();
// storage -> step-2
const storage = getStorage();

export { auth, db, storage }