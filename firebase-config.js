// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDY2dVr2B2AN5nGCWZy-iNmYm19G2nkQnA",
    authDomain: "sana-1c57d.firebaseapp.com",
    projectId: "sana-1c57d",
    storageBucket: "sana-1c57d.firebasestorage.app",
    messagingSenderId: "615159256634",
    appId: "1:615159256634:web:797e59a5c2535140274703",
    measurementId: "G-PCB2VFKYCL",
    // පහත ලින්ක් එක වෙනස් වෙන්න පුළුවන්. Console එකේ Realtime Database එකට ගිහින් උඩින්ම තියෙන URL එක මෙතනට දාන්න.
    databaseURL: "https://sana-1c57d-default-rtdb.firebaseio.com" 
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, onValue };