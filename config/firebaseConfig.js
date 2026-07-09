// config/firebaseConfig.js

import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence, getAuth } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDKpTpYDr2OuO3sz0ACfsPp7ipM0As4MsA",
  authDomain: "movax-logistics.firebaseapp.com",
  projectId: "movax-logistics",
  storageBucket: "movax-logistics.firebasestorage.app",
  messagingSenderId: "538962663523",
  appId: "1:538962663523:web:a405cb32b0350a6d6f0056",
  measurementId: "G-KDMTFGLPSQ"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let authInstance;
try {
  authInstance = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  authInstance = getAuth(app);
}

export const auth = authInstance;
export default app;