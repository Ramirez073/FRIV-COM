import { useLocation, Link } from "react-router";
import Perfil from "./Perfil";
import BotonIdioma from "../ui/BotonIdioma";
import { useLenguage } from "../../context/LenguageProvider";

export default function NavBar() {
  const { pathname } = useLocation();

  const { t } = useLenguage();
  const texto = t.nav;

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
                className={`nav-link text-white ${pathname === "/" ? "active" : ""}`}
                aria-current="page"
                href="/"
              >
                {texto.home}
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link  ${pathname === "/friends" ? "active" : ""}`}
                href="/friends"
              >
                {texto.amigos}
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/partida">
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
