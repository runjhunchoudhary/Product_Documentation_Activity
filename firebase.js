import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";

import {
    getDatabase,
    ref,
    set,
    onValue
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-database.js";
const firebaseConfig = {
  apiKey: "AIzaSyBsw7DvxE0EU7Xx522gnlE680-jFJ7pjoU",
  authDomain: "score-docbattle-arena.firebaseapp.com",
  projectId: "score-docbattle-arena",
  storageBucket: "score-docbattle-arena.firebasestorage.app",
  messagingSenderId: "404384306987",
  appId: "1:404384306987:web:54c94dec3acf8afb65176e",
  measurementId: "G-T1HFPFDV08",
  databaseURL:"https://score-docbattle-arena-default-rtdb.asia-southeast1.firebasedatabase.app/"
};



const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
export { ref, set, onValue };
