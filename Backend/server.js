const express = require(`express`);
const app = express();
const PORT = 3000;

const db = require(`./db`);

app.use(express.json());

app.listen(PORT, () => {
  console.log(`Escuchando en http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello world from express!");
});
