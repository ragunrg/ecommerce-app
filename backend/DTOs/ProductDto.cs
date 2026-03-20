using System.ComponentModel.DataAnnotations;

namespace backend.DTOs;

public class ProductListDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string? ImageUrl { get; set; }
    public string? Category { get; set; }
    public int Stock { get; set; }
    public bool IsActive { get; set; }
}

public class ProductDetailDto : ProductListDto
{
    public string? Description { get; set; }
    public Guid? CategoryId { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

public class CreateProductDto
{
    [Required]
    [StringLength(255)]
    public string Name { get; set; } = string.Empty;

    public string? Description { get; set; }

    [Required]
    [Range(0, 999999)]
    public decimal Price { get; set; }

    [Range(0, 999999)]
    public int Stock { get; set; } = 0;

    public Guid? CategoryId { get; set; }
    public string? ImageUrl { get; set; }
    public bool IsActive { get; set; } = true;
}

public class UpdateProductDto
{
    [StringLength(255)]
    public string? Name { get; set; }
    public string? Description { get; set; }

    [Range(0, 999999)]
    public decimal? Price { get; set; }

    [Range(0, 999999)]
    public int? Stock { get; set; }

    public Guid? CategoryId { get; set; }
    public string? ImageUrl { get; set; }
    public bool? IsActive { get; set; }
}