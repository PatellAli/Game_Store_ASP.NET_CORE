using System.ComponentModel.DataAnnotations;

namespace GamesStore.APIs.Dtos;

public record class UpdateGameDto
{
    [Required]
    [StringLength(50)]
    public string Name { get; set; } = string.Empty;
    [Required]
    public int GenreId { get; set; }
    [Required]
    [Range(1, 100)]
    public decimal Price { get; set; }

    [Required]
    public DateOnly ReleaseDate { get; set; }
}