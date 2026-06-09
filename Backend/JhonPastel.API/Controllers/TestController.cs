using Microsoft.AspNetCore.Mvc;

namespace JhonPastel.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TestController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok("API Jhon Pastel funcionando correctamente");
    }
}