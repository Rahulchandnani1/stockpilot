
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  BarChart3,
  Settings,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Inventory", icon: Package, href: "/inventory" },
  { name: "Orders", icon: ShoppingCart, href: "/orders" },
  { name: "Suppliers", icon: Truck, href: "/suppliers" },
  { name: "Analytics", icon: BarChart3, href: "/analytics" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white p-5">
      <div className="text-2xl font-bold mb-10">
        Stock<span className="text-blue-400">Pilot</span>
      </div>

      <p className="text-xs text-slate-400 mb-4 uppercase">
        Main Menu
      </p>

      <nav className="space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <Link
              href={item.href}
              key={item.name}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                index === 0
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-16 border-t border-slate-800 pt-5">
        <p className="text-sm text-slate-400">
          Inventory Management
        </p>
        <p className="text-xs text-slate-600 mt-2">
          Version 1.0.0
        </p>
      </div>
    </aside>
  );
}