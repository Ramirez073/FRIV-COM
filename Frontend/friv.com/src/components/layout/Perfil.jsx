import { useAuth } from "../../context/AuthProvider";

function Perfil() {
  const { usuario } = useAuth();
  const nombre = usuario.displayName;
  const foto = usuario.photoURL;

  return (
    <div className="dropdown perfil">
      <a
        href="#"
        className="d-flex align-items-center gap-2 text-decoration-none"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {foto ? (
          <Foto foto={foto} nombre={nombre} />
        ) : (
          <NoFoto nombre={nombre} />
        )}
      </a>
      <ul className="dropdown-menu dropdown-menu-end">
        <li>
          <a className="dropdown-item" href="#">
            Mi perfil
          </a>
        </li>
        <li>
          <a className="dropdown-item" href="#">
            Configuración
          </a>
        </li>
        <li>
          <hr className="dropdown-divider" />
        </li>
        <li>
          <a className="dropdown-item" href="#">
            Cerrar sesión
          </a>
        </li>
      </ul>
    </div>
  );
}

function Foto(props) {
  const { nombre, foto } = props;
  return (
    <img
      src={foto}
      alt={nombre}
      width="40"
      height="40"
      className="rounded-circle me-2"
    />
  );
}

function NoFoto({ nombre }) {
  const letra = nombre?.charAt(0).toUpperCase() ?? "?";

  return (
    <div
      className="rounded-circle bg-white text-primary fw-bold d-flex align-items-center justify-content-center flex-shrink-0 p-0 lh-1"
      style={{ width: 40, height: 40, fontSize: "1.25rem" }}
    >
      {letra}
    </div>
  );
}

export default Perfil;
