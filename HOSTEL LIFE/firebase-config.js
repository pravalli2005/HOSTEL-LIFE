// Import Firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getFirestore, collection, addDoc, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCxPhdKLuqUtwKToG8Uhikiw5vUG53WItg",
    authDomain: "hostel-life-9674b.firebaseapp.com",
    projectId: "hostel-life-9674b",
    storageBucket: "hostel-life-9674b.firebasestorage.app",
    messagingSenderId: "188648023529",
    appId: "1:188648023529:web:04f720d288bf59f3e91778",
    measurementId: "G-23GM2C7FXR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, query, where, getDocs };