import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

import { Routes, Route } from "react-router";
import Login from "./login";
import Registro from "./registro";
import MainLayout from "./components/layout/MainLayout";

function App() {
  return (
    <Routes>
      /*Rutas que si tienen el navbar visible*/
      <Route element={<MainLayout nombre="Rosa" />}>
        <Route index />
      </Route>
      /*Rutas que no tienen el navbar visible*/
      <Route path="login" element={<Login />} />
      <Route path="registro" element={<Registro />} />
    </Routes>
  );
}

export default App;
