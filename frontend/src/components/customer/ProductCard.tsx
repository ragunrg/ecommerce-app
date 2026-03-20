import { ShoppingCart } from "lucide-react";
import type { Product } from "../../types";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl border hover:shadow-lg transition-shadow overflow-hidden group">
      <div className="cursor-pointer" onClick={() => navigate(`/customer/products/${product.id}`)}>
        <img
          src={product.imageUrl || "https://via.placeholder.com/300x200"}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        {product.category && (
          <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
        )}
        <h3
          className="font-semibold mt-1 line-clamp-2 cursor-pointer hover:text-blue-600"
          onClick={() => navigate(`/customer/products/${product.id}`)}
        >
          {product.name}
        </h3>
        <p className="text-blue-600 font-bold text-lg mt-1">${product.price.toFixed(2)}</p>
        <div className="flex items-center justify-between mt-3">
          <span className={`text-xs font-medium ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>
          <button
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
