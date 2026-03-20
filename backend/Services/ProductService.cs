using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.DTOs;
using backend.Models;

namespace backend.Services;

public class ProductService
{
    private readonly AppDbContext _db;

    public ProductService(AppDbContext db) => _db = db;

    // Customer — active products only
    public async Task<PagedResult<ProductListDto>> GetProductsAsync(PaginationParams p)
    {
        var query = _db.Products
            .Include(x => x.Category)
            .Where(x => x.IsActive);

        if (!string.IsNullOrWhiteSpace(p.Search))
            query = query.Where(x => x.Name.ToLower().Contains(p.Search.ToLower()));

        if (p.CategoryId.HasValue)
            query = query.Where(x => x.CategoryId == p.CategoryId);

        var total = await query.CountAsync();

        var items = await query
            .OrderByDescending(x => x.CreatedAt)
            .Skip((p.Page - 1) * p.PageSize)
            .Take(p.PageSize)
            .Select(x => ToListDto(x))
            .ToListAsync();

        return new PagedResult<ProductListDto>
        {
            Items = items,
            TotalCount = total,
            Page = p.Page,
            PageSize = p.PageSize
        };
    }

    public async Task<ProductDetailDto?> GetProductByIdAsync(Guid id)
    {
        var p = await _db.Products
            .Include(x => x.Category)
            .FirstOrDefaultAsync(x => x.Id == id && x.IsActive);

        return p == null ? null : ToDetailDto(p);
    }

    // Admin — all products including inactive
    public async Task<PagedResult<ProductListDto>> GetAllProductsAdminAsync(PaginationParams p)
    {
        var query = _db.Products.Include(x => x.Category).AsQueryable();

        if (!string.IsNullOrWhiteSpace(p.Search))
            query = query.Where(x => x.Name.ToLower().Contains(p.Search.ToLower()));

        var total = await query.CountAsync();

        var items = await query
            .OrderByDescending(x => x.CreatedAt)
            .Skip((p.Page - 1) * p.PageSize)
            .Take(p.PageSize)
            .Select(x => ToListDto(x))
            .ToListAsync();

        return new PagedResult<ProductListDto>
        {
            Items = items,
            TotalCount = total,
            Page = p.Page,
            PageSize = p.PageSize
        };
    }

    public async Task<ProductDetailDto> CreateProductAsync(CreateProductDto dto)
    {
        var product = new Product
        {
            Name = dto.Name,
            Description = dto.Description,
            Price = dto.Price,
            Stock = dto.Stock,
            CategoryId = dto.CategoryId,
            ImageUrl = dto.ImageUrl,
            IsActive = dto.IsActive
        };

        _db.Products.Add(product);
        await _db.SaveChangesAsync();

        await _db.Entry(product).Reference(p => p.Category).LoadAsync();
        return ToDetailDto(product);
    }

    public async Task<ProductDetailDto?> UpdateProductAsync(Guid id, UpdateProductDto dto)
    {
        var product = await _db.Products.FindAsync(id);
        if (product == null) return null;

        if (dto.Name != null) product.Name = dto.Name;
        if (dto.Description != null) product.Description = dto.Description;
        if (dto.Price.HasValue) product.Price = dto.Price.Value;
        if (dto.Stock.HasValue) product.Stock = dto.Stock.Value;
        if (dto.CategoryId.HasValue) product.CategoryId = dto.CategoryId;
        if (dto.ImageUrl != null) product.ImageUrl = dto.ImageUrl;
        if (dto.IsActive.HasValue) product.IsActive = dto.IsActive.Value;
        product.UpdatedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
        await _db.Entry(product).Reference(p => p.Category).LoadAsync();
        return ToDetailDto(product);
    }

    public async Task<bool> DeleteProductAsync(Guid id)
    {
        var product = await _db.Products.FindAsync(id);
        if (product == null) return false;

        product.IsActive = false;
        product.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync();
        return true;
    }

    private static ProductListDto ToListDto(Product p) => new()
    {
        Id = p.Id,
        Name = p.Name,
        Price = p.Price,
        ImageUrl = p.ImageUrl,
        Category = p.Category?.Name,
        Stock = p.Stock,
        IsActive = p.IsActive
    };

    private static ProductDetailDto ToDetailDto(Product p) => new()
    {
        Id = p.Id,
        Name = p.Name,
        Price = p.Price,
        ImageUrl = p.ImageUrl,
        Category = p.Category?.Name,
        CategoryId = p.CategoryId,
        Stock = p.Stock,
        IsActive = p.IsActive,
        Description = p.Description,
        CreatedAt = p.CreatedAt,
        UpdatedAt = p.UpdatedAt
    };
}