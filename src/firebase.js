import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCMfoLUJ-2OT_PZk2Fls4hM0UmIsMKP16E",
  authDomain: "task-dashboard-5d757.firebaseapp.com",
  projectId: "task-dashboard-5d757",
  storageBucket: "task-dashboard-5d757.firebasestorage.app",
  messagingSenderId: "822386335509",
  appId: "1:822386335509:web:5b46d9e6190d9fe32fd31c"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
