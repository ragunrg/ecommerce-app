using Microsoft.AspNetCore.Mvc;
using backend.DTOs;
using backend.Services;

namespace backend.Controllers;

[ApiController]
[Route("api/admin")]
public class AdminController : ControllerBase
{
    private readonly ProductService _productService;
    private readonly OrderService _orderService;

    public AdminController(ProductService p, OrderService o)
    {
        _productService = p;
        _orderService = o;
    }

    // Products
    [HttpGet("products")]
    public async Task<IActionResult> GetProducts([FromQuery] PaginationParams p)
    {
        var result = await _productService.GetAllProductsAdminAsync(p);
        return Ok(ApiResponse<PagedResult<ProductListDto>>.Ok(result));
    }

    [HttpPost("products")]
    public async Task<IActionResult> Create([FromBody] CreateProductDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ApiResponse<string>.Fail("Invalid data"));

        var product = await _productService.CreateProductAsync(dto);
        return CreatedAtAction(nameof(Create),
            ApiResponse<ProductDetailDto>.Ok(product, "Product created"));
    }

    [HttpPut("products/{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateProductDto dto)
    {
        var product = await _productService.UpdateProductAsync(id, dto);
        if (product == null)
            return NotFound(ApiResponse<string>.Fail("Product not found"));

        return Ok(ApiResponse<ProductDetailDto>.Ok(product, "Product updated"));
    }

    [HttpDelete("products/{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _productService.DeleteProductAsync(id);
        if (!result)
            return NotFound(ApiResponse<string>.Fail("Product not found"));

        return Ok(ApiResponse<string>.Ok("Deleted", "Product deleted"));
    }

    // Orders
    [HttpGet("orders")]
    public async Task<IActionResult> GetOrders()
    {
        var orders = await _orderService.GetAllOrdersAsync();
        return Ok(ApiResponse<List<OrderResponseDto>>.Ok(orders));
    }

    [HttpPut("orders/{id}/status")]
    public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] UpdateOrderStatusDto dto)
    {
        var result = await _orderService.UpdateOrderStatusAsync(id, dto.Status);
        if (!result)
            return BadRequest(ApiResponse<string>.Fail("Invalid status or order not found"));

        return Ok(ApiResponse<string>.Ok("Updated", "Status updated"));
    }
}