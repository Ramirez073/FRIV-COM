const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const { initializeApp, applicationDefault } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

let app;

if (process.env.FRIV_ENV === "development") {
  app = initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID || "friv-com",
  });
  console.log("Conectado con éxito al Emulador de Firestore");
} else {
  app = initializeApp({
    credential: applicationDefault(),
  });
  console.log("Conectado con éxito a Firestore en Producción");
}

const db = getFirestore(app);

module.exports = db;
