import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

import { Routes, Route } from "react-router";
import Login from "./components/layout/login";
import Registro from "./components/layout/registro";
import MainLayout from "./components/layout/MainLayout";
import Home from "./components/layout/Home";
import ConfigPartidaModal from "./components/layout/ConfigPartidaModal";

function App() {
  return (
    <Routes>
      {/*Rutas que si tienen el navbar visible*/}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="friends" element={<ConfigPartidaModal />} />
      </Route>
      {/*Rutas que no tienen el navbar visible*/}
      <Route path="login" element={<Login />} />
      <Route path="registro" element={<Registro />} />
    </Routes>
  );
}

export default App;
