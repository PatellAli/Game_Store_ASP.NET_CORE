using System;
using GamesStore.APIs.Data;
using GamesStore.APIs.Mapping;
using Microsoft.EntityFrameworkCore;

namespace GamesStore.APIs.Endpoints;

public static class GenreEnpoints
{
    public static RouteGroupBuilder MapGenresEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("genres");

        group.MapGet("/", async (GameStoreContext dbContext) =>
            await dbContext.Genres
                           .Select(genre => genre.ToDto())
                           .AsNoTracking()
                           .ToListAsync());

        return group;
    }

}
