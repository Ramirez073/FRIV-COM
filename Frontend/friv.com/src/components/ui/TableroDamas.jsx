import "./TableroDamas.css";

export default function TableroDamas({ size }) {
  let tablero = Array(size).fill(null);
  console.log("Llegue!");
  return (
    <div className="tablero-damas">
      {tablero.map((columna, i) => (
        <div key={i} className="filaDamas">
          {tablero.map((elVert, j) => {
            const esOscura = (i + j) % 2 === 1;
            return (
              <span
                key={`${i}-${j}`}
                className={esOscura ? "el fill" : "el blank"}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
