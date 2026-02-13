import {getAuth, GoogleAuthProvider} from 'firebase/auth'
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "authexamnotes-4cdb9.firebaseapp.com",
  projectId: "authexamnotes-4cdb9",
  storageBucket: "authexamnotes-4cdb9.firebasestorage.app",
  messagingSenderId: "178652170189",
  appId: "1:178652170189:web:5d5b93a742db4976202684"
};


const app = initializeApp(firebaseConfig); 

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export {auth, provider};