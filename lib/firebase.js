// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyANcuTijyCiodmGdSKsSN6yNyPHmnjAW_E",
  authDomain: "video-card-42eb7.firebaseapp.com",
  projectId: "video-card-42eb7",
  storageBucket: "video-card-42eb7.firebasestorage.app",
  messagingSenderId: "955781063216",
  appId: "1:955781063216:web:1f3198948c0010eff0c3f5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);