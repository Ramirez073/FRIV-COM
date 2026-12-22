import { useAuth } from "../../context/AuthProvider";
import ProfileModal from "./ProfileModal";

function Perfil() {
  const { usuario } = useAuth();
  const nombre = usuario.displayName;
  const foto = usuario.photoURL;

  //Agregar un useState para cuando cambia el nombre

  return (
    <>
      <div className="perfil">
        <button
          type="button"
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#staticBackdrop"
        >
          {foto ? (
            <Foto foto={foto} nombre={nombre} />
          ) : (
            <NoFoto nombre={nombre} />
          )}
        </button>
      </div>
      <ProfileModal />
      {/*<ProfileModal />*/}
    </>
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
