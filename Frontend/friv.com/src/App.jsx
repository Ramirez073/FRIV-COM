import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

import { Routes, Route } from "react-router";
import Login from "./login";
import MainLayout from "./components/layout/MainLayout";

function App() {
  return (
    <Routes>
      /*Rutas que si tienen el navbar visible*/
      <Route element={<MainLayout nombre="Rosa" />}>
        <Route index />
      </Route>
      <Route path="login" element={<Login />} />
    </Routes>
  );
}

export default App;
