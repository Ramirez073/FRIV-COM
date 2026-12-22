
import { useLocation } from "react-router";
import Perfil from "./Perfil";
import idiomas from "../../idiomas.json";
import BotonIdioma from "../ui/BotonIdioma";

export default function NavBar() {
  const { pathname } = useLocation();
  const idioma = localStorage.getItem("idioma") || "es";

  const texto = idiomas[idioma].nav;

  return (
    <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          FRIV!COM
        </a>
        <div className="collapse navbar-collapse " id="navbarNav">
          <ul className="navbar-nav gap-lg-5">
            <li className="nav-item">
              <a
                className={`nav-link ${pathname === "/" ? "active" : ""}`}
                aria-current="page"
                href="/"
              >
                {texto.home}
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${pathname === "/friends" ? "active" : ""}`}
                href="/friends"
              >
                {texto.amigos}
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                {texto.partidas}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <BotonIdioma />

      <Perfil />
    </nav>
  );
}
