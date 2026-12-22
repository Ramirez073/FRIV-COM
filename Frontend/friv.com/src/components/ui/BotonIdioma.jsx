import idiomas from "../../idiomas.json";
import { useState } from "react";

export default function BotonIdioma() {
  const [idioma, setIdioma] = useState(localStorage.getItem("idioma") || "es");
  const texto = idiomas[idioma].nav;

  const cambiarIdioma = () => {
    let nuevoIdioma = "en";
    if (idioma === "en") {
      nuevoIdioma = "es";
    }
    setIdioma(nuevoIdioma);
    localStorage.setItem("idioma", nuevoIdioma);
    window.dispatchEvent(new Event("cambioIdioma"));
  };

  return (
    <button
      type="button"
      className="btn btn-outline-light btn-sm me-3"
      onClick={cambiarIdioma}
    >
      {texto.btnIdioma}
    </button>
  );
}
