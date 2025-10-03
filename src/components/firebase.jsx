// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCJnaSP4lnhtLvvCnxP83_0BKB50Wn0dxM",
  authDomain: "blog-30b86.firebaseapp.com",
  projectId: "blog-30b86",
  storageBucket: "blog-30b86.firebasestorage.app",
  messagingSenderId: "193854643835",
  appId: "1:193854643835:web:d824cde7fbe8e2556dccde",
  measurementId: "G-E0Q0Z2N9J7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const storage = getStorage(app);