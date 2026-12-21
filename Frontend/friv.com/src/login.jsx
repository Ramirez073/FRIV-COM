import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import { Link, useNavigate } from "react-router";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const credencial = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      console.log(
        "¡Sesión iniciada! UID:",
        credencial.user.uid,
        "Auth: ",
        credencial.user.auth,
      );
      navigate("/");
    } catch (err) {
      console.error("Error:", err.code);
      setError("Correo o contraseña incorrectos.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card p-4 shadow">
            <h3 className="text-center mb-4">Salón de Juegos</h3>

            {/* 1. Conectamos el envío del formulario */}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Correo electrónico</label>
                {/* 2. Conectamos el input de correo */}
                <input
                  type="email"
                  className="form-control"
                  placeholder="ejemplo@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Contraseña</label>
                {/* 3. Conectamos el input de contraseña */}
                <input
                  type="password"
                  className="form-control"
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* 4. Mostramos mensaje de error si falla */}
              {error && <div className="alert alert-danger py-2">{error}</div>}

              <button type="submit" className="btn btn-primary w-100">
                Ingresar
              </button>

              <Link
                to="/registro"
                className="btn btn-outline-secondary w-100 mt-2"
              >
                Crear Cuenta
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
