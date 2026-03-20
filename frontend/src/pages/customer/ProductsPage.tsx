import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts, getCategories } from "../../services/productService";
import Header from "../../components/customer/Header";
import ProductCard from "../../components/customer/ProductCard";
import Spinner from "../../components/ui/Spinner";
import EmptyState from "../../components/ui/EmptyState";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [page, setPage] = useState(1);

  const { data: categoryData } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", page, selectedCategory, search],
    queryFn: () => getProducts(page, 9, selectedCategory || undefined, search || undefined),
  });

  const handleSearch = (q: string) => { setSearch(q); setPage(1); };
  const handleCategory = (id: string) => { setSelectedCategory(id); setPage(1); };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={handleSearch} />
      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
        {/* Sidebar */}
        <aside className="w-48 shrink-0 hidden md:block">
          <div className="bg-white rounded-xl border p-4">
            <h3 className="font-semibold mb-3 text-gray-700">Categories</h3>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => handleCategory("")}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${selectedCategory === "" ? "bg-blue-600 text-white" : "hover:bg-gray-100"}`}
                >
                  All
                </button>
              </li>
              {categoryData?.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleCategory(cat.id)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${selectedCategory === cat.id ? "bg-blue-600 text-white" : "hover:bg-gray-100"}`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Products */}
        <main className="flex-1">
          {isLoading ? (
            <Spinner />
          ) : isError ? (
            <EmptyState title="Failed to load products" subtitle="Please try again" />
          ) : data?.items.length === 0 ? (
            <EmptyState title="No products found" subtitle="Try a different search or category" />
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-4">{data?.totalCount} products found</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {data?.items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {data && data.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                    className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40 hover:bg-gray-100">
                    Previous
                  </button>
                  {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((p) => (
                    <button key={p} onClick={() => setPage(p)}
                      className={`w-9 h-9 rounded-lg text-sm ${p === page ? "bg-blue-600 text-white" : "border hover:bg-gray-100"}`}>
                      {p}
                    </button>
                  ))}
                  <button onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))} disabled={page === data.totalPages}
                    className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40 hover:bg-gray-100">
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
