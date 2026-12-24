import { createContext, useContext, useEffect, useState } from "react";
import idiomas from "../data/idiomas.json";
const LenguageContext = createContext();

export default function LenaguageProvider({ children }) {
  const [idioma, setIdioma] = useState(() => {
    return localStorage.getItem("idioma") || "es";
  });

  useEffect(() => {
    localStorage.setItem("idioma", idioma);
  }, [idioma]);

  const t = idiomas[idioma] || idiomas["es"];

  return (
    <LenguageContext.Provider value={{ idioma, setIdioma, t }}>
      {children}
    </LenguageContext.Provider>
  );
}

export const useLenguage = () => useContext(LenguageContext);
