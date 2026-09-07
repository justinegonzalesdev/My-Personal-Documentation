import { connectAuthEmulator, getAuth } from "firebase/auth"
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore"

import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyB_zb51ar8IE5TVzYZYEfNjUj4kO-tdwxg",
  authDomain: "dev-cache-7ef80.firebaseapp.com",
  projectId: "dev-cache-7ef80",
  storageBucket: "dev-cache-7ef80.firebasestorage.app",
  messagingSenderId: "824340352864",
  appId: "1:824340352864:web:0380923b6b319e120b1805"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app);

if (process.env.NODE_ENV === 'development') {
	connectAuthEmulator(auth, 'http://localhost:9099', {disableWarnings: true});
	connectFirestoreEmulator(db, "localhost", 8080);
}