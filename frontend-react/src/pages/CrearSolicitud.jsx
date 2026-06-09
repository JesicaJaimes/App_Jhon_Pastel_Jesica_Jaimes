import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../CrearSolicitud.css";

function CrearSolicitud() {

  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [cedula, setCedula] = useState("");
  const [cargo, setCargo] = useState("");
  const [tipoSolicitud, setTipoSolicitud] = useState("Permiso");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [lider, setLider] = useState("");
  const [motivo, setMotivo] = useState("");

const guardarSolicitud = async () => {

  if (!nombre.trim()) {
    alert("⚠️ Debe ingresar el nombre del colaborador");
    return;
  }

  if (!cedula.trim()) {
    alert("⚠️ Debe ingresar la cédula");
    return;
  }

  if (!cargo.trim()) {
    alert("⚠️ Debe ingresar el cargo");
    return;
  }

  if (!fechaInicio) {
    alert("⚠️ Debe seleccionar la fecha de inicio");
    return;
  }

  if (!fechaFin) {
    alert("⚠️ Debe seleccionar la fecha fin");
    return;
  }

  if (!lider.trim()) {
    alert("⚠️ Debe ingresar el líder de área");
    return;
  }

  if (!motivo.trim()) {
    alert("⚠️ Debe ingresar el motivo de la solicitud");
    return;
  }

  if (fechaFin < fechaInicio) {
    alert("⚠️ La fecha fin no puede ser menor que la fecha inicio");
    return;
  }

  const respuesta = await fetch(
    "http://localhost:5152/api/solicitudes",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nombreColaborador: nombre,
        cedula: cedula,
        cargo: cargo,
        tipoSolicitud: tipoSolicitud,
        fechaInicio: fechaInicio,
        fechaFin: fechaFin,
        liderArea: lider,
        motivoSolicitud: motivo
      })
    }
  );

  const data = await respuesta.json();

  console.log("Solicitud creada:", data);

  alert("✅ Solicitud creada correctamente");

  setNombre("");
  setCedula("");
  setCargo("");
  setTipoSolicitud("Permiso");
  setFechaInicio("");
  setFechaFin("");
  setLider("");
  setMotivo("");
};

  return (
    <>

      <div className="logout-page">

        <button
          className="btn-logout"
          onClick={() => navigate("/")}
        >
          🚪 Cerrar Sesión
        </button>

      </div>

      <div className="form-container">

        <h1 className="form-title">
          Crear Solicitud
        </h1>

        <div className="form-group">
          <label>Nombre Colaborador</label>

          <input
            type="text"
            placeholder="Nombre colaborador"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Cédula</label>

          <input
            type="text"
            placeholder="Cédula"
            value={cedula}
            onChange={(e) => setCedula(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Cargo</label>

          <input
            type="text"
            placeholder="Cargo"
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Tipo Solicitud</label>

          <select
            value={tipoSolicitud}
            onChange={(e) => setTipoSolicitud(e.target.value)}
          >
            <option>Permiso</option>
            <option>Vacaciones</option>
            <option>Licencia</option>
            <option>Incapacidad</option>
          </select>
        </div>

        <div className="form-group">
          <label>Fecha Inicio</label>

          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Fecha Fin</label>

          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Líder de Área</label>

          <input
            type="text"
            placeholder="Nombre del líder"
            value={lider}
            onChange={(e) => setLider(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Motivo de la Solicitud</label>

          <textarea
            rows="4"
            placeholder="Ingrese el motivo de la solicitud"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
          />
        </div>

        <button
          className="btn-guardar"
          onClick={guardarSolicitud}
        >
          Guardar Solicitud
        </button>

      </div>

    </>
  );
}

export default CrearSolicitud;