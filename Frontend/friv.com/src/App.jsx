import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

import { Routes, Route } from "react-router";
import Login from "./components/layout/login";
import Registro from "./components/layout/registro";
import MainLayout from "./components/layout/MainLayout";
import ProfileModal from "./components/layout/ProfileModal";

function App() {
  return (
    <Routes>
      {/*Rutas que si tienen el navbar visible*/}
      <Route element={<MainLayout />}>
        <Route index />
        <Route path="friends" element={<ProfileModal />} />
      </Route>
      {/*Rutas que no tienen el navbar visible*/}
      <Route path="login" element={<Login />} />
      <Route path="registro" element={<Registro />} />
    </Routes>
  );
}

export default App;
