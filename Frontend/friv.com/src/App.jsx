import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

import { Routes, Route } from "react-router";
import Login from "./components/layout/login";
import Registro from "./components/layout/registro";
import MainLayout from "./components/layout/MainLayout";
import Home from "./components/layout/Home";
import Card from "./components/ui/Card";
import imagen from "./assets/memoria.png";

function App() {
  return (
    <Routes>
      {/*Rutas que si tienen el navbar visible*/}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="friends" />
      </Route>
      {/*Rutas que no tienen el navbar visible*/}
      <Route path="login" element={<Login />} />
      <Route path="registro" element={<Registro />} />
    </Routes>
  );
}

export default App;
