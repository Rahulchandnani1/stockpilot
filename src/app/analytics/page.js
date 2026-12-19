
"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

import {
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";

// Mock sales data for the chart
const revenueData = [
  { day: "Mon", revenue: 4500 },
  { day: "Tue", revenue: 7200 },
  { day: "Wed", revenue: 5800 },
  { day: "Thu", revenue: 9500 },
  { day: "Fri", revenue: 8200 },
  { day: "Sat", revenue: 12000 },
  { day: "Sun", revenue: 10500 },
];

// Mock order status data
const orderStatusData = [
  { name: "Completed", value: 45, color: "#16a34a" },
  { name: "Pending", value: 20, color: "#f59e0b" },
  { name: "Processing", value: 25, color: "#3b82f6" },
  { name: "Cancelled", value: 10, color: "#ef4444" },
];

// Mock top-selling products
const topProducts = [
  { name: "Wireless Mouse", sold: 120 },
  { name: "USB-C Cable", sold: 95 },
  { name: "Mechanical Keyboard", sold: 75 },
  { name: "Monitor 24 inch", sold: 60 },
  { name: "Office Chair", sold: 40 },
];

// Mock recent orders
const recentOrders = [
  {
    id: "ORD-1001",
    customer: "ABC Traders",
    amount: 4500,
    status: "Completed",
  },
  {
    id: "ORD-1002",
    customer: "XYZ Enterprises",
    amount: 4600,
    status: "Pending",
  },
  {
    id: "ORD-1003",
    customer: "Rahul Retail",
    amount: 3200,
    status: "Processing",
  },
  {
    id: "ORD-1004",
    customer: "Global Stores",
    amount: 7800,
    status: "Completed",
  },
];

const statusStyles = {
  Completed: "bg-green-100 text-green-700",
  Pending: "bg-amber-100 text-amber-700",
  Processing: "bg-blue-100 text-blue-700",
  Cancelled: "bg-red-100 text-red-700",
};

function SummaryCard({ title, value, icon: Icon, description }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className="rounded-lg bg-blue-50 p-2.5">
          <Icon size={20} className="text-blue-600" />
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-bold text-slate-900">
        {value}
      </h2>

      <p className="mt-2 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function AnalyticsPage() {
  const totalRevenue = revenueData.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  const totalOrders = orderStatusData.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const averageOrderValue =
    totalOrders > 0 ? totalRevenue / totalOrders : 0;

  const totalProductsSold = topProducts.reduce(
    (sum, item) => sum + item.sold,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Sales Analytics
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Track your sales, revenue and business performance.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <SummaryCard
            title="Total Revenue"
            value={`₹${totalRevenue.toLocaleString("en-IN")}`}
            icon={IndianRupee}
            description="Based on sample weekly sales"
          />

          <SummaryCard
            title="Total Orders"
            value={totalOrders}
            icon={ShoppingBag}
            description="Orders in sample dataset"
          />

          <SummaryCard
            title="Average Order Value"
            value={`₹${Math.round(averageOrderValue).toLocaleString("en-IN")}`}
            icon={TrendingUp}
            description="Revenue divided by orders"
          />

          <SummaryCard
            title="Products Sold"
            value={totalProductsSold}
            icon={Users}
            description="Units in sample dataset"
          />

        </div>

        {/* Revenue Chart and Order Status */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Revenue Chart */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">

            <div className="mb-6">
              <h2 className="font-semibold text-slate-900">
                Revenue Overview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Sales performance over the last 7 days
              </p>
            </div>

            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={revenueData}
                  margin={{
                    top: 10,
                    right: 10,
                    left: 0,
                    bottom: 0,
                  }}
                >
                  <defs>
                    <linearGradient
                      id="revenueGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#3b82f6"
                        stopOpacity={0.25}
                      />
                      <stop
                        offset="100%"
                        stopColor="#3b82f6"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />

                  <Tooltip
                    formatter={(value) => [
                      `₹${Number(value).toLocaleString("en-IN")}`,
                      "Revenue",
                    ]}
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #e2e8f0",
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    fill="url(#revenueGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Order Status */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">

            <div className="mb-4">
              <h2 className="font-semibold text-slate-900">
                Order Status
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Distribution of orders
              </p>
            </div>

            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {orderStatusData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              {orderStatusData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />

                    <span className="text-slate-600">
                      {item.name}
                    </span>
                  </div>

                  <span className="font-semibold text-slate-900">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Top Products */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">

          <div className="mb-6">
            <h2 className="font-semibold text-slate-900">
              Top Selling Products
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Products ranked by units sold
            </p>
          </div>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topProducts}
                layout="vertical"
                margin={{
                  top: 0,
                  right: 20,
                  left: 20,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#e2e8f0"
                />

                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={145}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#475569", fontSize: 12 }}
                />

                <Tooltip />

                <Bar
                  dataKey="sold"
                  name="Units Sold"
                  fill="#3b82f6"
                  radius={[0, 6, 6, 0]}
                  barSize={22}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Recent Orders */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

          <div className="border-b border-slate-200 p-5">
            <h2 className="font-semibold text-slate-900">
              Recent Orders
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Latest orders from your business
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">
                    Order ID
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Customer
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Amount
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50"
                  >
                    <td className="px-6 py-4 font-medium text-blue-600">
                      {order.id}
                    </td>

                    <td className="px-6 py-4 text-slate-700">
                      {order.customer}
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-900">
                      ₹{order.amount.toLocaleString("en-IN")}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          statusStyles[order.status]
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

        {/* Mock Data Notice */}
        <p className="text-center text-xs text-slate-400">
          Analytics currently uses sample data. Live database
          integration will be added during backend development.
        </p>

      </div>
    </div>
  );
}
