// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage'; // Import Firestore from firebase/firestore

const firebaseConfig = {
    apiKey: "AIzaSyCWkBGtwbTi0J4DgkOqNsjcwIb2bLyXa7c",
    authDomain: "stageapplication-7f5a5.firebaseapp.com",
    projectId: "stageapplication-7f5a5",
    storageBucket: "stageapplication-7f5a5.appspot.com",
    messagingSenderId: "8209082356",
    appId: "1:8209082356:web:112c54bf7a8b5e8ef93ba1",
    measurementId: "G-RQLYQ88BW9"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app); // Correctly initialize Firestore
const analytics = getAnalytics(app);
const storage = getStorage(app);

export { firestore, storage };
