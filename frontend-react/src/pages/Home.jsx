import { useNavigate } from "react-router-dom";
import "../Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      <div className="home-card">

        <div className="logo-empanada">
        🥟
        </div>

        <h1>JHON PASTEL</h1>

        <h2>Gestión de Solicitudes de Personal</h2>

        <button
          className="btn-home"
          onClick={() => navigate("/login-colaborador")}
        >
          Registrar Solicitud
        </button>

        <button
          className="btn-home btn-home-green"
          onClick={() => navigate("/login-lider")}
        >
          Aprobar Solicitudes
        </button>

        <p className="version">
        Versión 1.0
        </p>

      </div>

    </div>
  );
}

export default Home;