import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { getProductById } from "../../services/productService";
import { useCart } from "../../context/CartContext";
import Spinner from "../../components/ui/Spinner";

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id!),
    enabled: !!id,
  });

  if (isLoading) return <Spinner />;
  if (isError || !product)
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Product not found.</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-blue-600">Go Back</button>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row">
          <img
            src={product.imageUrl || "https://via.placeholder.com/500"}
            alt={product.name}
            className="w-full md:w-96 h-80 md:h-auto object-cover"
          />
          <div className="p-8 flex-1">
            {product.category && (
              <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">{product.category}</span>
            )}
            <h1 className="text-2xl font-bold mt-2">{product.name}</h1>
            <p className="text-3xl font-bold text-blue-600 mt-2">${product.price.toFixed(2)}</p>
            <p className="text-gray-500 mt-4 leading-relaxed">{product.description}</p>
            <p className={`mt-4 text-sm font-medium ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}>
              {product.stock > 0 ? `${product.stock} items left in stock` : "Out of stock"}
            </p>
            {product.stock > 0 && (
              <div className="flex items-center gap-3 mt-4">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 border rounded-lg flex items-center justify-center hover:bg-gray-100">-</button>
                <span className="text-lg font-semibold w-6 text-center">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="w-8 h-8 border rounded-lg flex items-center justify-center hover:bg-gray-100">+</button>
              </div>
            )}
            <button
              onClick={() => { for (let i = 0; i < qty; i++) addToCart(product); }}
              disabled={product.stock === 0}
              className="mt-6 w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
