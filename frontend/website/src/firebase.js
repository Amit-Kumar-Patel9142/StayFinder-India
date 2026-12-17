
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyATvNluuGysTHGjhm0-67P5gtlTRXtzBTA",
  authDomain: "stayfinder-india-4eebb.firebaseapp.com",
  projectId: "stayfinder-india-4eebb",
  storageBucket: "stayfinder-india-4eebb.firebasestorage.app",
  messagingSenderId: "957060570826",
  appId: "1:957060570826:web:209b4055e4eae58af61e33"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
