import { useState } from "react";
import Button from "../ui/Button";
import ButtonGrid from "../ui/ButtonGrid";
import { useLenguage } from "../../context/LenguageProvider";
import { useNavigate } from "react-router";

export default function ConfigPartidaModal(props) {
  const navigate = useNavigate();
  const { nombre, id } = props;
  const [modoJuego, setModoJuego] = useState("online");
  const [tableroSize, setSize] = useState(4);

  const { t } = useLenguage();
  const texto = t.juegos;

  const handleModoJuego = (modo) => {
    setModoJuego(modo);
  };

  const jugar = () => {
    const config = {
      juego: nombre,
      modo: modoJuego,
      size: parseInt(tableroSize),
    };

    console.log("Config de la partida: ", config);
    navigate("/juego", { state: config });
  };

  return (
    <>
      <div
        className="modal fade config-partida"
        id={id}
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog  modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                {nombre}
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="config-modo-juego">
                <p className="config-sub-header">{texto.titulos.modoJuego}</p>
                <ButtonGrid>
                  <Button
                    texto={texto.opciones.modos.enLinea}
                    className={`modal-purple ${modoJuego === "online" ? "active" : ""}`}
                    onClick={() => handleModoJuego("online")}
                  />
                  <Button
                    texto={texto.opciones.modos.bot}
                    className={`modal-purple ${modoJuego === "bot" ? "active" : ""}`}
                    onClick={() => handleModoJuego("bot")}
                  />
                </ButtonGrid>
              </div>
              <div className="board-size">
                <p className="config-sub-header">
                  {texto.titulos.tamanoTablero}
                </p>
                <ButtonGrid>
                  <Button
                    texto="4x4"
                    className={`modal-purple ${tableroSize === 4 ? "active" : ""}`}
                    onClick={() => setSize(4)}
                  />
                  <Button
                    texto="8x8"
                    className={`modal-purple ${tableroSize === 8 ? "active" : ""}`}
                    onClick={() => setSize(8)}
                  />
                  <Button
                    texto="12x12"
                    className={`modal-purple ${tableroSize === 12 ? "active" : ""}`}
                    onClick={() => setSize(12)}
                  />
                  <Button
                    texto="16x16"
                    className={`modal-purple ${tableroSize === 16 ? "active" : ""}`}
                    onClick={() => setSize(16)}
                  />
                </ButtonGrid>
              </div>
            </div>
            <div className="modal-footer">
              <ButtonGrid className="grid-space-between">
                <Button
                  texto={texto.jugar}
                  className=" btn btn-primary btn-accept"
                  data-bs-dismiss="modal"
                  onClick={jugar}
                />
                <Button
                  texto={texto.cancelar}
                  className="btn-cancel"
                  data-bs-dismiss="modal"
                />
              </ButtonGrid>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
