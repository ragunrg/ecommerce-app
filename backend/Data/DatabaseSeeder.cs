using backend.Data;
using backend.Models;

namespace backend.Data;

public class DatabaseSeeder
{
    public static async Task SeedAsync(AppDbContext db)
    {
        if (db.Categories.Any()) return; // Already seeded

        var categories = new List<Category>
        {
            new() { Name = "Electronics" },
            new() { Name = "Clothing" },
            new() { Name = "Home & Kitchen" },
            new() { Name = "Books" },
            new() { Name = "Sports" }
        };

        db.Categories.AddRange(categories);
        await db.SaveChangesAsync();

        var electronics = categories[0];
        var clothing = categories[1];
        var home = categories[2];

        var products = new List<Product>
        {
            new() { Name = "Wireless Headphones", Description = "Premium noise cancelling headphones", Price = 79.99m, Stock = 50, CategoryId = electronics.Id, ImageUrl = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
            new() { Name = "Smartphone Stand", Description = "Adjustable desk stand for phones", Price = 19.99m, Stock = 100, CategoryId = electronics.Id, ImageUrl = "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400" },
            new() { Name = "Bluetooth Speaker", Description = "Portable waterproof speaker", Price = 49.99m, Stock = 30, CategoryId = electronics.Id, ImageUrl = "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400" },
            new() { Name = "Cotton T-Shirt", Description = "Comfortable everyday t-shirt", Price = 24.99m, Stock = 200, CategoryId = clothing.Id, ImageUrl = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
            new() { Name = "Denim Jacket", Description = "Classic blue denim jacket", Price = 89.99m, Stock = 45, CategoryId = clothing.Id, ImageUrl = "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400" },
            new() { Name = "Running Shoes", Description = "Lightweight sports shoes", Price = 119.99m, Stock = 60, CategoryId = clothing.Id, ImageUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
            new() { Name = "Coffee Maker", Description = "12-cup programmable coffee maker", Price = 59.99m, Stock = 25, CategoryId = home.Id, ImageUrl = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400" },
            new() { Name = "Non-stick Pan Set", Description = "3-piece cookware set", Price = 44.99m, Stock = 35, CategoryId = home.Id, ImageUrl = "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" },
            new() { Name = "Desk Lamp", Description = "LED adjustable desk lamp", Price = 34.99m, Stock = 80, CategoryId = home.Id, ImageUrl = "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400" },
            new() { Name = "Wireless Charger", Description = "Fast wireless charging pad", Price = 29.99m, Stock = 90, CategoryId = electronics.Id, ImageUrl = "https://images.unsplash.com/photo-1591815302525-756a9bcc3425?w=400" }
        };

        db.Products.AddRange(products);
        await db.SaveChangesAsync();
    }
}