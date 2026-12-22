import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import AuthProvider from "./context/AuthProvider";
import LenaguageProvider from "./context/LenguageProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <LenaguageProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </LenaguageProvider>
    </AuthProvider>
  </StrictMode>,
);
