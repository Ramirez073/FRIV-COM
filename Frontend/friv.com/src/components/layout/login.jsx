import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from "react-router";
import { auth } from "../../firebase";

import { useLenguage } from "../../context/LenguageProvider";
import BotonIdioma from "../ui/BotonIdioma";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const { t } = useLenguage();
  const texto = t.login;
  console.log("Texto: ", texto);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const credencial = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      console.log("Sesión iniciada! UID:", credencial.user.uid);
      navigate("/");
    } catch (err) {
      console.error("Error de Firebase:", err.code);
      setError(texto.errorLogin);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="text-end mb-2">
            <BotonIdioma />
          </div>

          <div className="card p-4 shadow">
            <h3 className="text-center mb-4">{texto.tituloLogin}</h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">{texto.correo}</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder={texto.placeholderCorreo}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">{texto.contrasena}</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder={texto.placeholderContrasena}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && <div className="alert alert-danger py-2">{error}</div>}

              <button type="submit" className="btn btn-primary w-100">
                {texto.btnIngresar}
              </button>

              <Link
                to="/registro"
                className="btn btn-outline-secondary w-100 mt-2"
              >
                {texto.btnCrearCuenta}
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
