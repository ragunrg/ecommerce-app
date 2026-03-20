import { useQuery } from "@tanstack/react-query";
import { getAdminProducts, getAllOrders } from "../../services/adminService";
import Spinner from "../../components/ui/Spinner";

export default function DashboardPage() {
  const { data: products } = useQuery({
    queryKey: ["admin-products-dash"],
    queryFn: () => getAdminProducts(1, 100),
  });

  const { data: orders, isLoading } = useQuery({
    queryKey: ["admin-orders-dash"],
    queryFn: getAllOrders,
  });

  if (isLoading) return <Spinner />;

  const totalRevenue = orders?.reduce((s, o) => s + o.totalAmount, 0) || 0;
  const pendingOrders = orders?.filter((o) => o.status === "pending").length || 0;

  const stats = [
    { label: "Total Products", value: products?.totalCount || 0, color: "bg-blue-500" },
    { label: "Total Orders", value: orders?.length || 0, color: "bg-green-500" },
    { label: "Total Revenue", value: `$${totalRevenue.toFixed(2)}`, color: "bg-purple-500" },
    { label: "Pending Orders", value: pendingOrders, color: "bg-yellow-500" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl shadow-sm p-5">
            <div className={`w-10 h-10 ${s.color} rounded-lg mb-3`} />
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5">
        <h2 className="font-semibold mb-4">Recent Orders</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="pb-2">Order ID</th>
              <th className="pb-2">Customer</th>
              <th className="pb-2">Total</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders?.slice(0, 5).map((o) => (
              <tr key={o.id} className="border-b last:border-0">
                <td className="py-2 font-mono text-xs">{o.id.slice(0, 8).toUpperCase()}</td>
                <td className="py-2">{o.customerName}</td>
                <td className="py-2 font-semibold">${o.totalAmount.toFixed(2)}</td>
                <td className="py-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    o.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                    o.status === "delivered" ? "bg-green-100 text-green-700" :
                    "bg-blue-100 text-blue-700"
                  }`}>
                    {o.status}
                  </span>
                </td>
                <td className="py-2 text-gray-400">{new Date(o.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
