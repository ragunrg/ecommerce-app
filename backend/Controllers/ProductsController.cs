using Microsoft.AspNetCore.Mvc;
using backend.DTOs;
using backend.Services;

namespace backend.Controllers;

[ApiController]
[Route("api/products")]
public class ProductsController : ControllerBase
{
    private readonly ProductService _service;
    public ProductsController(ProductService service) => _service = service;

    [HttpGet]
    public async Task<IActionResult> GetProducts([FromQuery] PaginationParams p)
    {
        var result = await _service.GetProductsAsync(p);
        return Ok(ApiResponse<PagedResult<ProductListDto>>.Ok(result));
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetProduct(Guid id)
    {
        var product = await _service.GetProductByIdAsync(id);
        if (product == null)
            return NotFound(ApiResponse<string>.Fail("Product not found"));
        return Ok(ApiResponse<ProductDetailDto>.Ok(product));
    }
}