// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB0dZRwSNy6gr_zxLnNQg6evRONGdXNaeY",
  authDomain: "pawzy-19688.firebaseapp.com",
  projectId: "pawzy-19688",
  storageBucket: "pawzy-19688.firebasestorage.app",
  messagingSenderId: "171306249850",
  appId: "1:171306249850:web:813f40d2f4a8729c0d15c3",
  measurementId: "G-7DHB9WLPZP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth()
const provider = new GoogleAuthProvider() 

export {auth,provider}