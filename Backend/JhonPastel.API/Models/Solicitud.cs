namespace JhonPastel.API.Models;

public class Solicitud
{
    public int Id { get; set; }

    public string NombreColaborador { get; set; } = string.Empty;

    public string Cedula { get; set; } = string.Empty;

    public string Cargo { get; set; } = string.Empty;

    public string TipoSolicitud { get; set; } = string.Empty;

    public DateTime FechaInicio { get; set; }

    public DateTime FechaFin { get; set; }

    public string LiderArea { get; set; } = string.Empty;

    public string MotivoSolicitud { get; set; } = string.Empty;

    public string Estado { get; set; } = "Pendiente";

    public string ObservacionLider { get; set; } = string.Empty;
}