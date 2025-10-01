// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC84y9kot0o0kk9axaR2DXOKib9OaFUPJY",
  authDomain: "pr-crud.firebaseapp.com",
  projectId: "pr-crud",
  storageBucket: "pr-crud.firebasestorage.app",
  messagingSenderId: "731402672208",
  appId: "1:731402672208:web:de75d67ee7f1359ca71955"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);