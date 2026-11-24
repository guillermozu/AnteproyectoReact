import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBv2kZQj682XeuF1H0bwJ83ie8kcAciVCk",
  authDomain: "proyects-a0a4c.firebaseapp.com",
  projectId: "proyects-a0a4c",
  storageBucket: "proyects-a0a4c.firebasestorage.app",
  messagingSenderId: "824764676765",
  appId: "1:824764676765:web:c22cef368c336c568bf274"
};


const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

export { db, auth};