import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBxEfuaxKhqzxJXSB6SwfytfneulMv4Odk",
    authDomain: "mallboard.firebaseapp.com",
    projectId: "mallboard",
    storageBucket: "mallboard.firebasestorage.app",
    messagingSenderId: "243577721387",
    appId: "1:243577721387:web:037f99ff592cb83dc2506e"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);