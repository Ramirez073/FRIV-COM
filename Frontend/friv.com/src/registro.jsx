import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore"; // para guardar perfiles en firestore
import { Link } from "react-router"; // igual que en App.jsx
import { auth, db } from "./firebase";

function Registro() {
  const [nick, setNick] = useState("");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      // 1 crear usuario en Auth
      const credencial = await createUserWithEmailAndPassword(auth, email, password);
      const uid = credencial.user.uid;
      // 2 guardar perfil en firestore
      await setDoc(doc(db, "usuarios", uid), {
        email: email,
        nick: nick,
        victorias: 0, // lo agrego porque los usuarios de prueba lo tienen
      });
      alert("¡Cuenta creada con éxito!");
    } catch (err) {
      console.error("Error al registrar:", err.code);
      if (err.code === "auth/weak-password") {
        setError("La contraseña debe tener al menos 6 caracteres");
      } else if (err.code === "auth/email-already-in-use") {
        setError("Correo ya existente");
      } else {
        setError("No se pudo crear la cuenta");
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card p-4 shadow">
            <h3 className="text-center mb-4">Crear Cuenta</h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Nick (Apodo)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. Batman"
                  value={nick}
                  onChange={(e) => setNick(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Correo electrónico</label>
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
                <input
                  type="password"
                  className="form-control"
                  placeholder="Mínimo 6 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && <div className="alert alert-danger py-2">{error}</div>}

              <button type="submit" className="btn btn-success w-100">
                Registrarse
              </button>

              <Link to="/login" className="btn btn-outline-secondary w-100 mt-2">
                Ya tengo cuenta
              </Link>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Registro;
