import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

import { Routes, Route } from "react-router";
import Login from "./components/layout/login";
import Registro from "./components/layout/registro";
import MainLayout from "./components/layout/MainLayout";
import Home from "./components/layout/Home";
import Partida from "./components/layout/SesionJuego.jsx";
import TableroDamas from "./components/ui/TableroDamas.jsx";

function App() {
  return (
    <Routes>
      {/*Rutas que si tienen el navbar visible*/}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
      </Route>
      {/*Rutas que no tienen el navbar visible*/}
      <Route path="login" element={<Login />} />
      <Route path="registro" element={<Registro />} />
      <Route path="juego" element={<Partida />} />
    </Routes>
  );
}

export default App;
