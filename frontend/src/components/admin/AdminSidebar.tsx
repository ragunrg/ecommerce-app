import { NavLink } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingBag, Store } from "lucide-react";

const links = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/admin/products", icon: Package, label: "Products", end: false },
  { to: "/admin/orders", icon: ShoppingBag, label: "Orders", end: false },
];

export default function AdminSidebar() {
  return (
    <aside className="w-60 bg-slate-800 min-h-screen flex flex-col">
      <div className="flex items-center gap-2 px-6 py-5 text-white font-bold text-lg border-b border-slate-700">
        <Store className="w-5 h-5 text-blue-400" />
        ShopEasy Admin
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
