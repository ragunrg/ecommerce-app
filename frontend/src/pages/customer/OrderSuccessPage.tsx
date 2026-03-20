import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export default function OrderSuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderId = location.state?.orderId;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-sm p-10 text-center max-w-md">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Order Placed!</h1>
        <p className="text-gray-500 mb-2">Thank you for your purchase.</p>
        {orderId && (
          <p className="text-sm text-gray-400 mb-6">
            Order ID: <span className="font-mono font-medium">{orderId.slice(0, 8).toUpperCase()}</span>
          </p>
        )}
        <button
          onClick={() => navigate("/customer/products")}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
