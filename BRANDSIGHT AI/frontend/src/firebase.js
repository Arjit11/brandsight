// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA3XZYbbIDsPDe9C9V4Nz2kyxwI5tG3rdg",
  authDomain: "marketing-analytics-a99d0.firebaseapp.com",
  projectId: "marketing-analytics-a99d0",
  storageBucket: "marketing-analytics-a99d0.firebasestorage.app",
  messagingSenderId: "218821836870",
  appId: "1:218821836870:web:bc8434d315f8e596c3ca47",
  measurementId: "G-5BRSZ63BES"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);