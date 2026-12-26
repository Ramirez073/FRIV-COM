import TableroDamas from "../ui/TableroDamas";

export default function Tablero({ juego, size }) {
  switch (juego) {
    case "Damas":
      return <TableroDamas size={size} />;
    case "Memoria":
      return;
  }
}
