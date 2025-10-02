import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
 
const firebaseConfig = {
  apiKey: "AIzaSyAdVlOac8B_9aDAdeYTkPYXXKL3lJ4T9rA",
  authDomain: "trabalho-final2.firebaseapp.com",
  databaseURL: "https://trabalho-final2-default-rtdb.firebaseio.com",
  projectId: "trabalho-final2",
  storageBucket: "trabalho-final2.firebasestorage.app",
  messagingSenderId: "256462073345",
  appId: "1:256462073345:web:9428e44c645961ac705a00",
  measurementId: "G-R5G72QQ5R5"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, app };