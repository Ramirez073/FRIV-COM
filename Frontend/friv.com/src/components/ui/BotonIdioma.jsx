import { useLenguage } from "../../context/LenguageProvider";

export default function BotonIdioma() {
  const { idioma, setIdioma } = useLenguage();

  const handleClick = () => {
    setIdioma((actual) => (actual === "es" ? "en" : "es"));
  };

  return (
    <button
      type="button"
      className="btn btn-outline-light btn-sm me-3"
      onClick={handleClick}
    >
      {idioma === "es" ? "English" : "Español"}
    </button>
  );
}
