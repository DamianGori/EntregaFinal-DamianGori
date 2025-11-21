import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyALWEiAVpDUIOoFSoiDtcwcREyMV5JabMQ",
  authDomain: "damiangori-react.firebaseapp.com",
  projectId: "damiangori-react",
  storageBucket: "damiangori-react.firebasestorage.app",
  messagingSenderId: "698731126551",
  appId: "1:698731126551:web:8e1891acd1ac5046b0e152"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore();

export default db;