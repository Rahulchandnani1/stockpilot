
import { Pencil, Trash2 } from "lucide-react";

export default function InventoryTable({ products, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-slate-50">
          <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            <th className="px-6 py-4">Product</th>
            <th className="px-6 py-4">SKU</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Price</th>
            <th className="px-6 py-4">Stock</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {products.map((product) => (
            <tr
              key={product.id}
              className="transition hover:bg-slate-50/80"
            >
              <td className="whitespace-nowrap px-6 py-5">
                <span className="font-medium text-slate-900">
                  {product.name}
                </span>
              </td>

              <td className="whitespace-nowrap px-6 py-5 text-sm text-slate-500">
                {product.sku}
              </td>

              <td className="whitespace-nowrap px-6 py-5 text-sm text-slate-600">
                {product.category}
              </td>

              <td className="whitespace-nowrap px-6 py-5 text-sm font-medium text-slate-900">
                ₹{product.price.toLocaleString("en-IN")}
              </td>

              <td className="whitespace-nowrap px-6 py-5 text-sm text-slate-700">
                {product.stock} units
              </td>

              <td className="whitespace-nowrap px-6 py-5">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                    product.status === "In Stock"
                      ? "bg-emerald-50 text-emerald-700"
                      : product.status === "Low Stock"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-red-50 text-red-700"
                  }`}
                >
                  {product.status}
                </span>
              </td>

              <td className="whitespace-nowrap px-6 py-5">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(product)}
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                    title="Edit product"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    onClick={() => onDelete(product.id)}
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                    title="Delete product"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {products.length === 0 && (
            <tr>
              <td colSpan="7" className="px-6 py-16 text-center">
                <p className="font-medium text-slate-700">
                  No products found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Try changing your search or filters.
                </p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
