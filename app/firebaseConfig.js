// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB0VSLlluqb1q74-KLgsva3Yng3cBFgB9U",
  authDomain: "flowers-67d91.firebaseapp.com",
  projectId: "flowers-67d91",
  appId: "1:107703195079:web:6e139f11a14b5dfa1935e2",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
