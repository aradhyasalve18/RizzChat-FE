// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7ufCT4lEwDrugddEorv07cnRzSbr4RYk",
  authDomain: "auth-18-04-2007.firebaseapp.com",
  projectId: "auth-18-04-2007",
  storageBucket: "auth-18-04-2007.firebasestorage.app",
  messagingSenderId: "93423331485",
  appId: "1:93423331485:web:dab70f9f51d3b867584c74",
  measurementId: "G-W5WXP0Y1Y5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;