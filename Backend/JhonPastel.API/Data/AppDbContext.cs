using Microsoft.EntityFrameworkCore;
using JhonPastel.API.Models;

namespace JhonPastel.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<Solicitud> Solicitudes { get; set; }
}