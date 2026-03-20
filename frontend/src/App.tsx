import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "./context/CartContext";

import ProductsPage from "./pages/customer/ProductsPage";
import ProductDetailPage from "./pages/customer/ProductDetailPage";
import CheckoutPage from "./pages/customer/CheckoutPage";
import OrderSuccessPage from "./pages/customer/OrderSuccessPage";

import AdminLayout from "./pages/admin/AdminLayout";
import DashboardPage from "./pages/admin/DashboardPage";
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import ProductFormPage from "./pages/admin/ProductFormPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* Root redirect */}
            <Route path="/" element={<Navigate to="/customer/products" replace />} />

            {/* Customer Routes */}
            <Route path="/customer/products" element={<ProductsPage />} />
            <Route path="/customer/products/:id" element={<ProductDetailPage />} />
            <Route path="/customer/checkout" element={<CheckoutPage />} />
            <Route path="/customer/order-success" element={<OrderSuccessPage />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="products" element={<AdminProductsPage />} />
              <Route path="products/new" element={<ProductFormPage />} />
              <Route path="products/:id/edit" element={<ProductFormPage />} />
              <Route path="orders" element={<AdminOrdersPage />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={
              <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-300 mb-2">404</h1>
                  <p className="text-gray-500 mb-4">Page not found</p>
                  <a href="/" className="text-blue-600 hover:underline">Go Home</a>
                </div>
              </div>
            } />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" />
      </CartProvider>
    </QueryClientProvider>
  );
}
