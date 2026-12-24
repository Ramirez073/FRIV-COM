import { useState, useEffect, useRef } from "react";
import {
  getAuth,
  signOut,
  updateProfile,
  updatePassword,
  verifyBeforeUpdateEmail,
  reauthenticateWithCredential,
  EmailAuthProvider,
} from "firebase/auth";
import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthProvider";
import idiomas from "../../data/idiomas.json";

const ERRORES = {
  "auth/invalid-credential": "La contraseña actual no es correcta.",
  "auth/wrong-password": "La contraseña actual no es correcta.",
  "auth/email-already-in-use": "Ese correo ya está en uso.",
  "auth/invalid-new-email": "El correo nuevo no es válido.",
  "auth/weak-password": "La contraseña nueva es muy débil.",
  "auth/too-many-requests": "Demasiados intentos. Espera un momento.",
};

const VACIO = { nombre: "", correo: "", actual: "", nueva: "", confirmar: "" };

export default function ProfileModal() {
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const auth = getAuth();
  const modalRef = useRef(null);

  const [idioma, setIdioma] = useState(localStorage.getItem("idioma") || "es");
  const texto = idiomas[idioma].perfil;

  useEffect(() => {
    const actualizarIdioma = () => {
      setIdioma(localStorage.getItem("idioma") || "es");
    };
    window.addEventListener("cambioIdioma", actualizarIdioma);
    return () => window.removeEventListener("cambioIdioma", actualizarIdioma);
  }, []);

  const [vista, setVista] = useState("perfil");
  const [datos, setDatos] = useState(VACIO);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const usaPassword = auth.currentUser?.providerData.some(
    (p) => p.providerId === "password",
  );

  const abrir = (nuevaVista) => {
    setDatos({ ...VACIO, nombre: usuario?.displayName || "" });
    setError("");
    setAviso("");
    setVista(nuevaVista);
  };

  useEffect(() => {
    const modal = modalRef.current;
    const limpiar = () => {
      setVista("perfil");
      setDatos(VACIO);
      setError("");
      setAviso("");
    };
    modal.addEventListener("hidden.bs.modal", limpiar);
    return () => modal.removeEventListener("hidden.bs.modal", limpiar);
  }, []);

  const reautenticar = () =>
    reauthenticateWithCredential(
      auth.currentUser,
      EmailAuthProvider.credential(auth.currentUser.email, datos.actual),
    );

  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    setError("");

    if (vista === "password" && datos.nueva !== datos.confirmar) {
      setError(texto.errorCoinciden);
      return;
    }

    setGuardando(true);
    try {
      let mensaje = texto.avisoNombre;
      if (vista === "nombre") {
        await updateProfile(auth.currentUser, { displayName: datos.nombre });
      } else if (vista === "correo") {
        await reautenticar();
        await verifyBeforeUpdateEmail(auth.currentUser, datos.correo);
        mensaje = `Revisa ${datos.correo} y abre el enlace para confirmar el cambio.`;
      } else {
        await reautenticar();
        await updatePassword(auth.currentUser, datos.nueva);
        mensaje = texto.avisoPassword;
      }
      setDatos(VACIO);
      setVista("perfil");
      setAviso(mensaje);
    } catch (err) {
      console.error("Error al actualizar:", err);
      setError(ERRORES[err.code] || texto.errorGenerico);
    } finally {
      setGuardando(false);
    }
  };

  const campo = (clave, etiqueta, type, extra = {}) => (
    <div className="mb-3">
      <label htmlFor={`perfil-${clave}`} className="form-label">
        {etiqueta}
      </label>
      <input
        id={`perfil-${clave}`}
        type={type}
        className="form-control"
        value={datos[clave]}
        onChange={(e) => setDatos({ ...datos, [clave]: e.target.value })}
        required
        {...extra}
      />
    </div>
  );

  const handleCerrarSesion = async () => {
    try {
      await signOut(auth);
      document.querySelector("#staticBackdrop .btn-close")?.click();
      navigate("/login");
    } catch (err) {
      console.error("Error al cerrar sesión:", err);
    }
  };

  const inicial = (usuario?.displayName || usuario?.email || "U")
    .charAt(0)
    .toUpperCase();

  return (
    <div
      ref={modalRef}
      className="modal fade perfil"
      id="staticBackdrop"
      tabIndex="-1"
      aria-labelledby="staticBackdropLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content bg-white text-dark" data-bs-theme="light">
          <div className="perfil-banner">
            <h1 className="modal-title fs-5" id="staticBackdropLabel">
              {texto.titulos[vista]}
            </h1>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Cerrar"
            ></button>
          </div>

          <div className="perfil-cuerpo">
            <div className="perfil-avatar mx-auto" aria-hidden="true">
              {inicial}
            </div>

            {vista === "perfil" ? (
              <>
                <div className="text-center mt-3 mb-4">
                  <h2 className="h5 fw-bold mb-1">
                    {usuario?.displayName || texto.sinNombre}
                  </h2>
                  <p className="text-muted small mb-0 text-break">
                    {usuario?.email}
                  </p>
                </div>
                {aviso && (
                  <p className="alert alert-success small" role="status">
                    {aviso}
                  </p>
                )}
                <div className="d-grid gap-2">
                  <button
                    type="button"
                    className="btn perfil-suave"
                    onClick={() => abrir("nombre")}
                  >
                    {texto.btnNombre}
                  </button>
                  {usaPassword && (
                    <>
                      <button
                        type="button"
                        className="btn perfil-suave"
                        onClick={() => abrir("correo")}
                      >
                        {texto.btnCorreo}
                      </button>
                      <button
                        type="button"
                        className="btn perfil-suave"
                        onClick={() => abrir("password")}
                      >
                        {texto.btnPassword}
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="btn perfil-salir"
                    onClick={handleCerrarSesion}
                  >
                    {texto.btnSalir}
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleGuardar} className="mt-3">
                {vista === "nombre" &&
                  campo("nombre", texto.labelNombre, "text")}
                {vista === "correo" &&
                  campo("correo", texto.labelCorreoNuevo, "email")}
                {vista !== "nombre" &&
                  campo("actual", texto.labelActual, "password", {
                    autoComplete: "current-password",
                  })}
                {vista === "password" && (
                  <>
                    {campo("nueva", texto.labelNueva, "password", {
                      minLength: 6,
                      autoComplete: "new-password",
                    })}
                    {campo("confirmar", texto.labelConfirmar, "password", {
                      autoComplete: "new-password",
                    })}
                  </>
                )}
                {error && (
                  <p className="text-danger small" role="alert">
                    {error}
                  </p>
                )}
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn perfil-suave flex-fill"
                    onClick={() => abrir("perfil")}
                    disabled={guardando}
                  >
                    {texto.btnCancelar}
                  </button>
                  <button
                    type="submit"
                    className="btn perfil-primario flex-fill"
                    disabled={guardando}
                  >
                    {guardando ? texto.btnGuardando : texto.btnGuardar}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
