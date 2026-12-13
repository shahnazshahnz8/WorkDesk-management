
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyA5XkOymYbn_GKUykTrs9elEq-PtrA304E",
  authDomain: "todos-project-two.firebaseapp.com",
  databaseURL: "https://todos-project-two-default-rtdb.firebaseio.com",
  projectId: "todos-project-two",
  storageBucket: "todos-project-two.firebasestorage.app",
  messagingSenderId: "758115897841",
  appId: "1:758115897841:web:913d31886a956935a0f450"
};


const app = initializeApp(firebaseConfig);
export default firebaseConfig