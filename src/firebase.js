import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBslw_BIXlthiWwYfv6VtXicNJXHs9gf24",
  authDomain: "edusphere-lms-64fa6.firebaseapp.com",
  projectId: "edusphere-lms-64fa6",
  storageBucket: "edusphere-lms-64fa6.firebasestorage.app",
  messagingSenderId: "825899610607",
  appId: "1:825899610607:web:d535f51461ea05f794c61a",
  measurementId: "G-KF2ZQDQYKB"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
