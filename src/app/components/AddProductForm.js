
"use client";

import { useState } from "react";

export default function AddProductForm({
  onAdd,
  onCancel,
  products,
  initialData,
}) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    sku: initialData?.sku || "",
    category: initialData?.category || "Electronics",
    price: initialData?.price ?? "",
    stock: initialData?.stock ?? "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!formData.sku.trim()) {
      newErrors.sku = "SKU is required";
    } else {
      const duplicate = products.some(
        (product) =>
          product.sku.toLowerCase() ===
            formData.sku.trim().toLowerCase() &&
          product.id !== initialData?.id
      );

      if (duplicate) {
        newErrors.sku = "This SKU already exists";
      }
    }

    if (formData.price === "" || !Number.isFinite(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = "Enter a valid price greater than zero";
    }

    if (
      formData.stock === "" ||
      !Number.isInteger(Number(formData.stock)) ||
      Number(formData.stock) < 0
    ) {
      newErrors.stock = "Enter a valid non-negative whole number";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onAdd({
      ...formData,
      name: formData.name.trim(),
      sku: formData.sku.trim(),
      price: Number(formData.price),
      stock: Number(formData.stock),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6">
        <h2 className="mb-5 text-xl font-bold">
          {initialData ? "Edit Product" : "Add New Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm">Product Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2"
            />
            {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm">SKU</label>
            <input
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2"
            />
            {errors.sku && <p className="text-sm text-red-600">{errors.sku}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2"
            >
              <option>Electronics</option>
              <option>Furniture</option>
              <option>Accessories</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm">Price (₹)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full rounded-lg border px-3 py-2"
              />
              {errors.price && <p className="text-sm text-red-600">{errors.price}</p>}
            </div>

            <div>
              <label className="mb-1 block text-sm">Stock</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="w-full rounded-lg border px-3 py-2"
              />
              {errors.stock && <p className="text-sm text-red-600">{errors.stock}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button type="button" onClick={onCancel} className="rounded-lg border px-4 py-2">
              Cancel
            </button>

            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-white">
              {initialData ? "Update Product" : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
