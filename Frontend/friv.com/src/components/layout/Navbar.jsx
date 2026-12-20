import Perfil from "./Perfil";
import { useLocation } from "react-router";

export default function NavBar(props) {
  const { foto, nombre } = props;
  const { pathname } = useLocation();
  console.log("Path actual: ", pathname);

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
                Home
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link ${pathname === "/friends" ? "active" : ""}`}
                href="/friends"
              >
                Amigos
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Mis partidas
              </a>
            </li>
          </ul>
        </div>
      </div>
      <Perfil foto={foto} nombre={nombre} />
    </nav>
  );
}
