import { useLenguage } from "../../context/LenguageProvider";
import ConfigPartidaModal from "../layout/ConfigPartidaModal";
import { useId } from "react";

export default function GameCard(props) {
  const { titulo, imagen, href } = props;
  const color = "#ffd23f";
  const modalId = `config-${useId().replace(/:/g, "")}`;

  const { t } = useLenguage();
  const texto = t.juegos;

  const listaJuegos = [
    { id: "Damas", titulo: "damas" },
    { id: "Memoria", titulo: "memoria" },
  ];

  const juego =
    texto.juego[listaJuegos.find((item) => item.id === titulo).titulo];

  return (
    <>
      <div className="card game-card" style={{ "--fondo": color }}>
        <img src={imagen} className="card-img-top" alt="" />
        <div className="card-body">
          <h2 className="card-title">{juego}</h2>
          <button
            type="button"
            className="btn btn-primary stretched-link"
            data-bs-toggle="modal"
            data-bs-target={`#${modalId}`}
            aria-label={`Jugar ${juego}`}
          >
            {texto.jugar}
          </button>
        </div>
      </div>
      <ConfigPartidaModal id={modalId} nombre={juego} />
    </>
  );
}
