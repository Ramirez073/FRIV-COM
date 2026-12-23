import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "fake-api-key",
  projectId: "friv-com",
};

const app = initializeApp(firebaseConfig);

// 1. Autenticación (Puerto 9099)
export const auth = getAuth(app);
connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });

// 2. Base de datos Firestore (Puerto 8080)
export const db = getFirestore(app);
connectFirestoreEmulator(db, "127.0.0.1", 8080);
