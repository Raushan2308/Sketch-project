
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAVnNEace1M1B6jexfaclWwgLOv_96wNN0",
  authDomain: "sketch-project-5611f.firebaseapp.com",
  projectId: "sketch-project-5611f",
  storageBucket: "sketch-project-5611f.firebasestorage.app",
  messagingSenderId: "593378194502",
  appId: "1:593378194502:web:fdf22a43235ab049000647",
  measurementId: "G-MCXJP4L1PY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
