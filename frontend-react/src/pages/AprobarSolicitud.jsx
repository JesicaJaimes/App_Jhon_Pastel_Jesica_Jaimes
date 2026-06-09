import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../CrearSolicitud.css";

function AprobarSolicitud() {

  const navigate = useNavigate();

  const [observacion, setObservacion] = useState("");
  const [solicitud, setSolicitud] = useState(null);

  useEffect(() => {

    const cargarSolicitudes = async () => {

      try {

        const respuesta = await fetch(
          "http://localhost:5152/api/solicitudes"
        );

        const data = await respuesta.json();

        console.log("Solicitudes:", data);

        if (data.length > 0) {
        setSolicitud(data[data.length - 1]);
        }

      } catch (error) {

        console.error(
          "Error consultando solicitudes:",
          error
        );

      }

    };

    cargarSolicitudes();

  }, []);

const aprobarSolicitud = async () => {

  if (!observacion.trim()) {
    alert("⚠️ Debe ingresar una observación");
    return;
  }

  const respuesta = await fetch(
    `http://localhost:5152/api/solicitudes/${solicitud.id}/aprobar`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(observacion)
    }
  );

  const data = await respuesta.json();

  console.log("Solicitud aprobada:", data);

  alert("✅ Solicitud aprobada correctamente");

  setSolicitud(data);
  setObservacion("");

};

const rechazarSolicitud = async () => {

  if (!observacion.trim()) {
    alert("⚠️ Debe ingresar una observación");
    return;
  }

  const respuesta = await fetch(
    `http://localhost:5152/api/solicitudes/${solicitud.id}/rechazar`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(observacion)
    }
  );

  const data = await respuesta.json();

  console.log("Solicitud rechazada:", data);

  alert("❌ Solicitud rechazada correctamente");

  setSolicitud(data);
  setObservacion("");

};

  if (!solicitud) {
    return <h2>Cargando solicitud...</h2>;
  }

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
          🥟
        </h1>

        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px"
          }}
        >
          Gestión de Solicitud
        
        </h2>

        <div
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontWeight: "bold",
            fontSize: "20px",
            padding: "10px",
            borderRadius: "8px",
            backgroundColor:
              solicitud.estado === "Aprobada"
                ? "#d4edda"
                : solicitud.estado === "Rechazada"
                ? "#f8d7da"
                : "#fff3cd",
            color:
              solicitud.estado === "Aprobada"
                ? "#155724"
                : solicitud.estado === "Rechazada"
                ? "#721c24"
                : "#856404"
          }}
        >
          Estado: {solicitud.estado}
        </div>

        

        <div className="form-group">
          <label>Nombre Colaborador</label>

          <input
            type="text"
            value={solicitud.nombreColaborador}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Cédula</label>

          <input
            type="text"
            value={solicitud.cedula}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Cargo</label>

          <input
            type="text"
            value={solicitud.cargo}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Tipo Solicitud</label>

          <input
            type="text"
            value={solicitud.tipoSolicitud}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Fecha Inicio</label>

          <input
            type="text"
            value={solicitud.fechaInicio}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Fecha Fin</label>

          <input
            type="text"
            value={solicitud.fechaFin}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Motivo Solicitud</label>

          <textarea
            value={solicitud.motivoSolicitud}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Observación del Líder</label>

          <textarea
            placeholder="Ingrese una observación"
            value={observacion}
            onChange={(e) => setObservacion(e.target.value)}
          />
        </div>

        <button
        className="btn-aprobar"
        onClick={aprobarSolicitud}
        disabled={solicitud.estado !== "Pendiente"}
        >
        Aprobar
        </button>

        <button
        className="btn-rechazar"
        onClick={rechazarSolicitud}
        disabled={solicitud.estado !== "Pendiente"}
        > 
        Rechazar
        </button>

        <button
          className="btn-back"
          onClick={() => navigate("/")}
        >
          Volver
        </button>

      </div>
    </>
  );
}

export default AprobarSolicitud;