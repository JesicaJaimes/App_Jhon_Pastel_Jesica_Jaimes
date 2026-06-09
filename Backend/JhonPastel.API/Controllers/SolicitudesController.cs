using Microsoft.AspNetCore.Mvc;
using JhonPastel.API.Models;
using JhonPastel.API.Data;
using Microsoft.EntityFrameworkCore;

namespace JhonPastel.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SolicitudesController : ControllerBase
{
    private readonly AppDbContext _context;

    public SolicitudesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public IActionResult Get()
    {
        var solicitudes = _context.Solicitudes.ToList();

        return Ok(solicitudes);
    }

    [HttpPost]
    public IActionResult CrearSolicitud([FromBody] Solicitud solicitud)
    {
        _context.Solicitudes.Add(solicitud);

        _context.SaveChanges();

        return Ok(solicitud);
    }

    [HttpPut("{id}/aprobar")]
    public IActionResult Aprobar(int id, [FromBody] string observacion)
    {
        var solicitud = _context.Solicitudes
            .FirstOrDefault(s => s.Id == id);

        if (solicitud == null)
        {
            return NotFound("Solicitud no encontrada");
        }

        solicitud.Estado = "Aprobada";
        solicitud.ObservacionLider = observacion;

        _context.SaveChanges();

        return Ok(solicitud);
    }

    [HttpPut("{id}/rechazar")]
    public IActionResult Rechazar(int id, [FromBody] string observacion)
    {
        var solicitud = _context.Solicitudes
            .FirstOrDefault(s => s.Id == id);

        if (solicitud == null)
        {
            return NotFound("Solicitud no encontrada");
        }

        solicitud.Estado = "Rechazada";
        solicitud.ObservacionLider = observacion;

        _context.SaveChanges();

        return Ok(solicitud);
    }
}