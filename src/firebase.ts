import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Public Web SDK config for the existing Freedom Earn Firebase project.
const firebaseConfig = {
  apiKey: "AIzaSyD4MkX0Vkx2EQ29zeChZS-xfDfXqGEaHJ4",
  authDomain: "freedom-earn-f7833.firebaseapp.com",
  projectId: "freedom-earn-f7833",
  storageBucket: "freedom-earn-f7833.firebasestorage.app",
  messagingSenderId: "549641734008",
  appId: "1:549641734008:web:2895f884ae842950cb2a8d"
};
const app = initializeApp(firebaseConfig);
// Auth only. Do not initialize Firestore until its rules/path audit is complete.
export const auth = getAuth(app);
