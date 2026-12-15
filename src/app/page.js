
import {
  Package,
  ShoppingCart,
  AlertTriangle,
  IndianRupee,
} from "lucide-react";

import Sidebar from "../app/components/Sidebar";
import Header from "../app/components/Header";
import DashboardCard from "../app/components/DashboardCard";

const stats = [
  {
    title: "Total Products",
    value: "1,248",
    subtitle: "Products in inventory",
    icon: Package,
  },
  {
    title: "Total Orders",
    value: "356",
    subtitle: "Orders this month",
    icon: ShoppingCart,
  },
  {
    title: "Low Stock Items",
    value: "18",
    subtitle: "Require restocking",
    icon: AlertTriangle,
  },
  {
    title: "Total Revenue",
    value: "₹2,45,000",
    subtitle: "Revenue this month",
    icon: IndianRupee,
  },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Header />

        <div className="p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {stats.map((item) => (
              <DashboardCard
                key={item.title}
                title={item.title}
                value={item.value}
                subtitle={item.subtitle}
                icon={item.icon}
              />
            ))}
          </div>

          <div className="mt-8 bg-white border rounded-xl p-6">
            <h2 className="text-lg font-semibold text-slate-800">
              Recent Activity
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Your recent inventory and order activities
              will appear here.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}