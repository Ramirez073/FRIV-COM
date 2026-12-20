import Login from "./login";
import "bootstrap/dist/css/bootstrap.min.css";

import { Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
    </Routes>
  );
}

export default App;
