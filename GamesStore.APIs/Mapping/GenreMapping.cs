using GamesStore.APIs.Dtos;
using GamesStore.APIs.Entities;

namespace GamesStore.APIs.Mapping;

public static class GenreMapping
{
    public static GenreDto ToDto(this Genre genre)
    {
        return new GenreDto(genre.Id, genre.Name);

    }
}
