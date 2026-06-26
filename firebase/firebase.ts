// Import Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBBgwBpkNCbTkUwBGraHThGIjDuz2m9XS8",
  authDomain: "title-verifier-84cf3.firebaseapp.com",
  projectId: "title-verifier-84cf3",
  storageBucket: "title-verifier-84cf3.appspot.com", // fixed ".app" -> ".appspot.com"
  messagingSenderId: "90759920296",
  appId: "1:90759920296:web:234688bc70492c86c5e09d",
  measurementId: "G-0QCEWHZYYG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth and Firestore references
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
