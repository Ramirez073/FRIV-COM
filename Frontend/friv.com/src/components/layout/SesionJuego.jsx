import { Link, Navigate, useLocation } from "react-router";
import Tablero from "./Tablero";

export default function SesionJuego() {
  const { state: config } = useLocation();

  if (!config) return <Navigate to="/" replace />;

  return (
    <main className="partida">
      <header className="partida-barra">
        <h1>{config.juego}</h1>
        <Link to="/" className="partida-salir">
          Salir
        </Link>
      </header>
      <Tablero juego={config.juego} size={config.size} />
    </main>
  );
}
