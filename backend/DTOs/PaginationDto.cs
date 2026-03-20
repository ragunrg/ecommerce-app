namespace backend.DTOs;

public class PaginationParams
{
    public int Page { get; set; } = 1;
    public int PageSize { get; set; } = 9;
    public string? Search { get; set; }
    public Guid? CategoryId { get; set; }
}

public class PagedResult<T>
{
    public List<T> Items { get; set; } = new();
    public int TotalCount { get; set; }
    public int Page { get; set; }
    public int PageSize { get; set; }
    public int TotalPages => (int)Math.Ceiling((double)TotalCount / PageSize);
}