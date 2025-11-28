using GamesStore.APIs.Data;
using GamesStore.APIs.Dtos;
using GamesStore.APIs.EndpointValidation;
using GamesStore.APIs.Entities;
using GamesStore.APIs.Mapping;
using Microsoft.EntityFrameworkCore;

namespace GamesStore.APIs.Endpoints;

public static class GamesEndpoints
{
    const string GetGameEndPointName = "GetGame";

    public static RouteGroupBuilder MapGamesEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("games");
        //Get all games
        group.MapGet("/", async (GameStoreContext dbContext) =>
                                await dbContext.Games
                                         .Include(game => game.Genre)
                                         .Select(game => game.ToGameSummaryDto())
                                         .AsNoTracking()
                                         .ToListAsync());

        //Get game by id
        group.MapGet("/{id}", async (int id, GameStoreContext dbContext) =>
        {

            Game? game = await dbContext.Games.FindAsync(id);

            return game is null ? Results.NotFound() : Results.Ok(game.ToGameDetailsDto());
        })
        .WithName(GetGameEndPointName);

        //POST
        group.MapPost("/", async (CreateGameDto newGame, GameStoreContext dbContext) =>
        {
            Game game = newGame.ToEntity();
            dbContext.Games.Add(game);
            await dbContext.SaveChangesAsync();


            return Results.CreatedAtRoute(
                GetGameEndPointName,
                new { id = game.Id },
                game.ToGameDetailsDto());

        }).AddEndpointFilter<CreateGameValidator>();

        //PUT
        group.MapPut("/{id}", async (int id, UpdateGameDto updatedGame, GameStoreContext dbContext) =>
        {
            var existingGame = await dbContext.Games.FindAsync(id);
            if (existingGame is null)
            {
                return Results.NotFound();
            }

            dbContext.Entry(existingGame)
                    .CurrentValues
                    .SetValues(updatedGame.ToEntity(id));

            await dbContext.SaveChangesAsync();

            return Results.NoContent();
        }).AddEndpointFilter<UpdateGameValidator>();

        //DELETE
        group.MapDelete("/{id}", async (int id, GameStoreContext dbContext) =>
        {
            await dbContext.Games.Where(game => game.Id == id).ExecuteDeleteAsync();
            return Results.NoContent();
        });

        return group;
    }
}
