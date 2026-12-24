import ConfigPartidaModal from "../layout/ConfigPartidaModal";
import { useId } from "react";

export default function GameCard(props) {
  const { titulo, imagen, href } = props;
  const color = "#ffd23f";
  const modalId = `config-${useId().replace(/:/g, "")}`;

  return (
    <>
      <div className="card game-card" style={{ "--fondo": color }}>
        <img src={imagen} className="card-img-top" alt="" />
        <div className="card-body">
          <h2 className="card-title">{titulo}</h2>
          <button
            type="button"
            className="btn btn-primary stretched-link"
            data-bs-toggle="modal"
            data-bs-target={`#${modalId}`}
            aria-label={`Jugar ${titulo}`}
          >
            Jugar
          </button>
        </div>
      </div>
      <ConfigPartidaModal id={modalId} nombre={titulo} />
    </>
  );
}


