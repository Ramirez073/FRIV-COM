import { juegos } from "../../data/juegos";
import GameCard from "./Card";

export default function GameGrid() {
  return (
    <div class="row g-2 text-center">
      {juegos.map(({ id, ...juego }) => (
        <div
          key={id}
          className="col-12 col-sm-6 col-md-4 d-flex gy-4 justify-content-center"
        >
          <GameCard {...juego} />
        </div>
      ))}
    </div>
  );
}
