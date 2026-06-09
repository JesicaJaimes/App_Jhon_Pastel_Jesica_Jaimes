import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Login.css";

function LoginLider() {

  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

const ingresar = () => {

  if (!correo.trim()) {
    alert("⚠️ Debe ingresar el correo");
    return;
  }

  if (!password.trim()) {
    alert("⚠️ Debe ingresar la contraseña");
    return;
  }

  console.log({
    correo,
    password
  });

  navigate("/aprobar-solicitud");
};

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-logo">
          🥟
        </div>

        <h1>Inicio de Sesión Líder</h1>

        <div className="login-group">
          <label>Correo</label>

          <input
            type="email"
            placeholder="Ingrese su correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>

        <div className="login-group">
          <label>Contraseña</label>

          <input
            type="password"
            placeholder="Ingrese su contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className="btn-login"
          onClick={ingresar}
        >
          Ingresar
        </button>

        <button
          className="btn-back"
          onClick={() => navigate("/")}
        >
          Volver
        </button>

      </div>

    </div>
  );
}

export default LoginLider;