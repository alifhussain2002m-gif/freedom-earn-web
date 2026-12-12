import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Public Firebase Web config for the existing Freedom Earn project.
const firebaseConfig = {
  apiKey: "AIzaSyD4MkX0Vkx2EQ29zeChZS-xfDfXqGEaHJ4",
  authDomain: "freedom-earn-f7833.firebaseapp.com",
  projectId: "freedom-earn-f7833",
  storageBucket: "freedom-earn-f7833.firebasestorage.app",
  messagingSenderId: "549641734008",
  appId: "1:549641734008:web:2895f884ae842950cb2a8d"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
