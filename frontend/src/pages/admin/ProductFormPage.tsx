import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProductById, getCategories } from "../../services/productService";
import { createProduct, updateProduct } from "../../services/adminService";
import toast from "react-hot-toast";

export default function ProductFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
    imageUrl: "",
    isActive: true,
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const { data: existing } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id!),
    enabled: isEdit,
  });

  useEffect(() => {
    if (existing) {
      setForm({
        name: existing.name,
        description: existing.description || "",
        price: existing.price.toString(),
        stock: existing.stock.toString(),
        categoryId: existing.categoryId || "",
        imageUrl: existing.imageUrl || "",
        isActive: existing.isActive,
      });
    }
  }, [existing]);

  const mutation = useMutation({
    mutationFn: (data: object) =>
      isEdit ? updateProduct(id!, data) : createProduct(data),
    onSuccess: () => {
      toast.success(isEdit ? "Product updated!" : "Product created!");
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      navigate("/admin/products");
    },
    onError: (e: any) => toast.error(e.message),
  });

  const handleSubmit = () => {
    if (!form.name || !form.price || !form.stock) {
      toast.error("Name, price and stock are required");
      return;
    }
    mutation.mutate({
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
      categoryId: form.categoryId || null,
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        {isEdit ? "Edit Product" : "Add New Product"}
      </h1>

      <div className="bg-white rounded-xl shadow-sm p-6 max-w-xl">
        {[
          { label: "Product Name *", key: "name", type: "text" },
          { label: "Price *", key: "price", type: "number" },
          { label: "Stock *", key: "stock", type: "number" },
          { label: "Image URL", key: "imageUrl", type: "text" },
        ].map(({ label, key, type }) => (
          <div key={key} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
              type={type}
              value={form[key as keyof typeof form] as string}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select category</option>
            {categories?.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {form.imageUrl && (
          <img
            src={form.imageUrl}
            alt="preview"
            className="w-32 h-32 object-cover rounded-lg mb-4 border"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        )}

        <div className="mb-6 flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700">Active</label>
          <button
            onClick={() => setForm({ ...form, isActive: !form.isActive })}
            className={`relative w-10 h-6 rounded-full transition-colors ${form.isActive ? "bg-blue-600" : "bg-gray-300"}`}
          >
            <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.isActive ? "translate-x-4" : ""}`} />
          </button>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/admin/products")}
            className="flex-1 border rounded-lg py-2 text-sm hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={mutation.isPending}
            className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
          >
            {mutation.isPending ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
          </button>
        </div>
      </div>
    </div>
  );
}
