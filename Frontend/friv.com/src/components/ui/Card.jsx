export default function GameCard(props) {
  const { titulo, imagen, href } = props;
  const color = "#ffd23f";
  return (
    <div className="card game-card" style={{ "--fondo": color }}>
      <img src={imagen} className="card-img-top" alt="" />
      <div className="card-body">
        <h2 className="card-title">{titulo}</h2>
        <a
          href={href}
          className="btn btn-primary stretched-link"
          aria-label={`Jugar ${titulo}`}
        >
          Jugar
        </a>
      </div>
    </div>
  );
}
