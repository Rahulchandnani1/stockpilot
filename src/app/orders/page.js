
"use client";

import { useMemo, useState } from "react";
import { products as initialProducts } from "../../data/Dummydata";
import {
  Plus,
  Search,
  X,
  Trash2,
  ShoppingBag,
} from "lucide-react";

const initialOrders = [
  {
    id: "ORD-1001",
    customerName: "ABC Traders",
    items: [
      {
        productId: 1,
        productName: "Wireless Mouse",
        quantity: 5,
        price: 900,
      },
    ],
    total: 4500,
    status: "Completed",
    createdAt: "2026-12-14",
  },
  {
    id: "ORD-1002",
    customerName: "XYZ Enterprises",
    items: [
      {
        productId: 2,
        productName: "Mechanical Keyboard",
        quantity: 2,
        price: 2300,
      },
    ],
    total: 4600,
    status: "Pending",
    createdAt: "2026-12-15",
  },
];

const statusStyles = {
  Pending: "bg-amber-100 text-amber-700",
  Processing: "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [items, setItems] = useState([
    {
      productId: "",
      quantity: 1,
      unitPrice: "",
    },
  ]);

  const [error, setError] = useState("");

  // Calculate order total whenever items change
  const orderTotal = useMemo(() => {
    return items.reduce((total, item) => {
      const quantity = Number(item.quantity) || 0;
      const price = Number(item.unitPrice) || 0;

      return total + quantity * price;
    }, 0);
  }, [items]);

  // Add another product row
  function addItem() {
    setItems((prev) => [
      ...prev,
      {
        productId: "",
        quantity: 1,
        unitPrice: "",
      },
    ]);
  }

  // Update a field in a product row
  function updateItem(index, field, value) {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, [field]: value }
          : item
      )
    );
  }

  // Remove a product row
  function removeItem(index) {
    setItems((prev) =>
      prev.filter((_, i) => i !== index)
    );
  }

  // When product changes, clear the old price
  function handleProductChange(index, productId) {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              productId,
              unitPrice: "",
            }
          : item
      )
    );
  }

  // Reset the form
  function resetForm() {
    setCustomerName("");
    setItems([
      {
        productId: "",
        quantity: 1,
        unitPrice: "",
      },
    ]);
    setError("");
    setShowForm(false);
  }

  // Create a new order
  function handleCreateOrder(e) {
    e.preventDefault();
    setError("");

    if (!customerName.trim()) {
      setError("Please enter customer name.");
      return;
    }

    if (items.length === 0) {
      setError("Please add at least one product.");
      return;
    }

    const validItems = [];

    for (const item of items) {
      if (!item.productId) {
        setError("Please select a product.");
        return;
      }

      const quantity = Number(item.quantity);
      const unitPrice = Number(item.unitPrice);

      if (!Number.isInteger(quantity) || quantity <= 0) {
        setError("Quantity must be a positive whole number.");
        return;
      }

      if (!item.unitPrice || !Number.isFinite(unitPrice) || unitPrice <= 0) {
        setError("Please enter a valid unit price greater than zero.");
        return;
      }

      const product = initialProducts.find(
        (p) => p.id === Number(item.productId)
      );

      if (!product) {
        setError("Selected product was not found.");
        return;
      }

      if (quantity > product.stock) {
        setError(
          `Only ${product.stock} units of ${product.name} are available.`
        );
        return;
      }

      const alreadyAdded = validItems.some(
        (p) => p.productId === product.id
      );

      if (alreadyAdded) {
        setError("You cannot add the same product twice.");
        return;
      }

      validItems.push({
        productId: product.id,
        productName: product.name,
        quantity,
        price: unitPrice,
      });
    }

    const total = validItems.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    );

    const newOrder = {
      id: `ORD-${Date.now()}`,
      customerName: customerName.trim(),
      items: validItems,
      total,
      status: "Pending",
      createdAt: new Date().toISOString().split("T")[0],
    };

    setOrders((prev) => [newOrder, ...prev]);

    resetForm();
  }

  // Update order status
  function handleStatusChange(orderId, newStatus) {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  }

  // Search orders
  const filteredOrders = orders.filter((order) => {
    const searchValue = search.toLowerCase();

    return (
      order.id.toLowerCase().includes(searchValue) ||
      order.customerName.toLowerCase().includes(searchValue)
    );
  });

  // Dashboard statistics
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  );

  const completedRevenue = completedOrders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Orders
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage customer orders and track their status.
            </p>
          </div>

          <button
            onClick={() => {
              setError("");
              setShowForm(true);
            }}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Create Order
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Orders
              </p>
              <ShoppingBag className="text-blue-600" size={22} />
            </div>

            <h2 className="mt-4 text-3xl font-bold text-slate-900">
              {totalOrders}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Pending Orders
              </p>
              <ShoppingBag className="text-amber-600" size={22} />
            </div>

            <h2 className="mt-4 text-3xl font-bold text-slate-900">
              {pendingOrders}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Completed Revenue
              </p>
              <ShoppingBag className="text-green-600" size={22} />
            </div>

            <h2 className="mt-4 text-3xl font-bold text-slate-900">
              ₹{completedRevenue.toLocaleString("en-IN")}
            </h2>
          </div>

        </div>

        {/* Orders Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">

          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-slate-900">
                All Orders
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage your orders.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search order or customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              />
            </div>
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
                    Products
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Total
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Date
                  </th>
                  <th className="px-6 py-4 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-6 py-5 font-medium text-blue-600">
                        {order.id}
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 font-medium text-slate-800">
                        {order.customerName}
                      </td>

                      <td className="px-6 py-5 text-slate-600">
                        <div className="max-w-xs space-y-1">
                          {order.items.map((item, index) => (
                            <p key={`${item.productId}-${index}`}>
                              {item.productName} × {item.quantity}
                            </p>
                          ))}
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 font-semibold text-slate-900">
                        ₹{order.total.toLocaleString("en-IN")}
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 text-slate-500">
                        {order.createdAt}
                      </td>

                      <td className="whitespace-nowrap px-6 py-5">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(
                              order.id,
                              e.target.value
                            )
                          }
                          className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none ${
                            statusStyles[order.status]
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center text-slate-500"
                    >
                      No orders found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
            Showing {filteredOrders.length} of {orders.length} orders
          </div>

        </div>
      </div>

      {/* Create Order Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">

          <div className="my-8 w-full max-w-3xl rounded-2xl bg-white shadow-xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 p-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Create New Order
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter customer and product details.
                </p>
              </div>

              <button
                onClick={resetForm}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateOrder}>

              <div className="max-h-[65vh] space-y-6 overflow-y-auto p-6">

                {/* Customer Name */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Customer Name
                  </label>

                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) =>
                      setCustomerName(e.target.value)
                    }
                    placeholder="Enter customer name"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                {/* Product Items */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-semibold text-slate-800">
                      Order Items
                    </h3>

                    <button
                      type="button"
                      onClick={addItem}
                      className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      <Plus size={16} />
                      Add Product
                    </button>
                  </div>

                  <div className="space-y-4">

                    {items.map((item, index) => {
                      const selectedProduct = initialProducts.find(
                        (product) =>
                          product.id === Number(item.productId)
                      );

                      const lineTotal =
                        (Number(item.quantity) || 0) *
                        (Number(item.unitPrice) || 0);

                      return (
                        <div
                          key={index}
                          className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                        >

                          <div className="mb-4 flex items-center justify-between">
                            <p className="text-sm font-semibold text-slate-700">
                              Product {index + 1}
                            </p>

                            {items.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeItem(index)}
                                className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                              >
                                <Trash2 size={16} />
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                            {/* Product */}
                            <div className="md:col-span-2">
                              <label className="mb-2 block text-sm font-medium text-slate-700">
                                Product
                              </label>

                              <select
                                value={item.productId}
                                onChange={(e) =>
                                  handleProductChange(
                                    index,
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 outline-none focus:border-blue-500"
                              >
                                <option value="">
                                  Select product
                                </option>

                                {initialProducts.map((product) => (
                                  <option
                                    key={product.id}
                                    value={product.id}
                                  >
                                    {product.name} (Stock: {product.stock})
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* Quantity */}
                            <div>
                              <label className="mb-2 block text-sm font-medium text-slate-700">
                                Quantity
                              </label>

                              <input
                                type="number"
                                min="1"
                                step="1"
                                value={item.quantity}
                                onChange={(e) =>
                                  updateItem(
                                    index,
                                    "quantity",
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 outline-none focus:border-blue-500"
                              />

                              {selectedProduct && (
                                <p className="mt-1 text-xs text-slate-500">
                                  Available stock: {selectedProduct.stock}
                                </p>
                              )}
                            </div>

                            {/* Unit Price */}
                            <div>
                              <label className="mb-2 block text-sm font-medium text-slate-700">
                                Unit Price (₹)
                              </label>

                              <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={item.unitPrice}
                                onChange={(e) =>
                                  updateItem(
                                    index,
                                    "unitPrice",
                                    e.target.value
                                  )
                                }
                                placeholder="Enter price"
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 outline-none focus:border-blue-500"
                              />
                            </div>

                          </div>

                          <div className="mt-4 flex justify-end border-t border-slate-200 pt-3">
                            <p className="text-sm text-slate-600">
                              Line Total:{" "}
                              <span className="font-bold text-slate-900">
                                ₹{lineTotal.toLocaleString("en-IN")}
                              </span>
                            </p>
                          </div>

                        </div>
                      );
                    })}

                  </div>
                </div>

                {/* Order Total */}
                <div className="flex items-center justify-between rounded-xl bg-blue-50 p-5">
                  <span className="font-semibold text-slate-700">
                    Order Total
                  </span>

                  <span className="text-2xl font-bold text-blue-700">
                    ₹{orderTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Error */}
                {error && (
                  <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

              </div>

              {/* Modal Footer */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-200 p-6 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Create Order
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
