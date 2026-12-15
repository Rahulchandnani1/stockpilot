
"use client";

import { useState } from "react";
import {
  Search,
  Plus,
  Package,
  PackageCheck,
  AlertTriangle,
  CircleAlert,
} from "lucide-react";
import { products as initialProducts } from "../../data/Dummydata";
import InventoryTable from "../components/InventoryTable";
import AddProductForm from "../components/AddProductForm";
import StockMovementForm from "../components/StockMovementForm";
import StockHistoryTable from "../components/StockHistoryTable";
import { ArrowDownUp } from "lucide-react";
export default function InventoryPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
const [sortBy, setSortBy] = useState("name");
const [sortOrder, setSortOrder] = useState("asc");
const [currentPage, setCurrentPage] = useState(1);
const [showStockForm, setShowStockForm] = useState(false);
const [transactions, setTransactions] = useState([]);
const [pageSize, setPageSize] = useState(5);
 function handleSaveProduct(productData) {
  if (selectedProduct) {
    // Update existing product
    setProducts((prev) =>
      prev.map((product) =>
        product.id === selectedProduct.id
          ? {
              ...product,
              ...productData,
              status:
                productData.stock === 0
                  ? "Out of Stock"
                  : productData.stock <= 10
                    ? "Low Stock"
                    : "In Stock",
            }
          : product
      )
    );
  } else {
    // Add new product
    const newProduct = {
      id: Date.now(),
      ...productData,
      status:
        productData.stock === 0
          ? "Out of Stock"
          : productData.stock <= 10
            ? "Low Stock"
            : "In Stock",
    };

    setProducts((prev) => [...prev, newProduct]);
  }

  setSelectedProduct(null);
  setShowForm(false);
}

function handleEditProduct(product) {
  setSelectedProduct(product);
  setShowForm(true);
}
function handleStockMovement(movement) {
  const product = products.find(
    (p) => p.id === movement.productId
  );

  if (!product) return;

  const previousStock = product.stock;

  const newStock =
    movement.type === "IN"
      ? previousStock + movement.quantity
      : previousStock - movement.quantity;

  // Extra safety check
  if (newStock < 0) return;

  // Update product stock
  setProducts((prevProducts) =>
    prevProducts.map((p) =>
      p.id === movement.productId
        ? {
            ...p,
            stock: newStock,
            status: getStockStatus(newStock),
          }
        : p
    )
  );

  // Record transaction
  const newTransaction = {
    id: Date.now(),
    productId: movement.productId,
    productName: movement.productName,
    type: movement.type,
    quantity: movement.quantity,
    previousStock,
    newStock,
    note: movement.note,
    createdAt: new Date().toISOString(),
  };

  setTransactions((prev) => [
    newTransaction,
    ...prev,
  ]);

  setShowStockForm(false);
}
function getStockStatus(stock) {
  if (stock === 0) return "Out of Stock";
  if (stock <= 10) return "Low Stock";
  return "In Stock";
}
function handleDeleteProduct(id) {
  const confirmed = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmed) return;

  setProducts((prev) => prev.filter((product) => product.id !== id));
}

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesStatus =
      status === "All" || product.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  
   
return (
  <div className="min-h-screen bg-slate-50 p-5 md:p-8">
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Inventory
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your products, stock levels and pricing.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedProduct(null);
            setShowForm(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Product
        </button>
        <button
  onClick={() => setShowStockForm(true)}
  className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-white hover:bg-indigo-700"
>
  <ArrowDownUp size={18} />
  Stock Movement
</button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Products",
            value: products.length,
            icon: Package,
          },
          {
            title: "In Stock",
            value: products.filter(p => p.status === "In Stock").length,
            icon: PackageCheck,
          },
          {
            title: "Low Stock",
            value: products.filter(p => p.status === "Low Stock").length,
            icon: AlertTriangle,
          },
          {
            title: "Out of Stock",
            value: products.filter(p => p.status === "Out of Stock").length,
            icon: CircleAlert,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>
                <Icon size={20} className="text-slate-400" />
              </div>

              <p className="mt-3 text-2xl font-bold text-slate-900">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Product Table Section */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* Toolbar */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              All Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage your inventory items.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 sm:w-64">
              <Search size={17} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full py-2.5 text-sm outline-none"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Furniture">Furniture</option>
              <option value="Accessories">Accessories</option>
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
        </div>

        {/* Table Information */}
        <div className="flex items-center justify-between px-5 py-4">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-900">
              {filteredProducts.length}
            </span> products
          </p>
        </div>

        <InventoryTable
          products={filteredProducts}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
        />
      </div>
{showStockForm && (
  <StockMovementForm
    products={products}
    onSubmit={handleStockMovement}
    onClose={() => setShowStockForm(false)}
  />
)}

<div className="mt-8">
  <StockHistoryTable transactions={transactions} />
</div>
      {/* Add/Edit Modal */}
      {showForm && (
        <AddProductForm
          key={selectedProduct?.id || "new"}
          products={products}
          initialData={selectedProduct}
          onAdd={handleSaveProduct}
          onCancel={() => {
            setShowForm(false);
            setSelectedProduct(null);
          }}
        />
      )}

    </div>
  </div>
);

  
}