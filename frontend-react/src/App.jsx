import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import LoginLider from "./pages/LoginLider";
import CrearSolicitud from "./pages/CrearSolicitud";
import AprobarSolicitud from "./pages/AprobarSolicitud";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login-colaborador"
          element={<Login />}
        />

        <Route
          path="/login-lider"
          element={<LoginLider />}
        />

        <Route
          path="/crear-solicitud"
          element={<CrearSolicitud />}
        />

        <Route
          path="/aprobar-solicitud"
          element={<AprobarSolicitud />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;