import { useState } from "react";
import { ShoppingCart, Search, Store } from "lucide-react";
import { useCart } from "../../context/CartContext";
import CartDrawer from "./CartDrawer";

interface Props {
  onSearch: (q: string) => void;
}

export default function Header({ onSearch }: Props) {
  const { cartCount } = useCart();
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") onSearch(query);
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xl min-w-fit">
            <Store className="w-6 h-6" />
            ShopEasy
          </div>
          <div className="flex-1 flex items-center border rounded-lg px-3 py-1.5 bg-gray-50 max-w-xl mx-auto">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input
              className="bg-transparent flex-1 outline-none text-sm"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearch}
            />
            <button onClick={() => onSearch(query)} className="text-xs text-blue-600 font-medium ml-2">
              Search
            </button>
          </div>
          <button onClick={() => setCartOpen(true)} className="relative p-2 hover:bg-gray-100 rounded-full">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
