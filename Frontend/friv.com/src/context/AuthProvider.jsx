import { getAuth, onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import Spinner from "../components/ui/Spinner";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCarga] = useState(true);

  useEffect(() => {
    const auth = getAuth();

    const unsuscribe = onAuthStateChanged(
      auth,
      (usuarioActual) => {
        setUsuario(usuarioActual);
        setCarga(false);
      },
      [],
    );

    return () => unsuscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, cargando }}>
      {cargando ? <Spinner /> : children}
    </AuthContext.Provider>
  );
}
