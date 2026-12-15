
export default function StockHistoryTable({ transactions }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b p-5">
        <h2 className="text-lg font-semibold text-slate-800">
          Stock Transaction History
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Track all stock additions and removals.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-4">Product</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Quantity</th>
              <th className="px-5 py-4">Previous</th>
              <th className="px-5 py-4">New Stock</th>
              <th className="px-5 py-4">Note</th>
              <th className="px-5 py-4">Date</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-5 py-10 text-center text-slate-500">
                  No stock movements recorded yet.
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {transaction.productName}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        transaction.type === "IN"
                          ? "bg-green-50 text-green-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {transaction.type === "IN" ? "Stock In" : "Stock Out"}
                    </span>
                  </td>

                  <td className="px-5 py-4 font-medium">
                    {transaction.type === "IN" ? "+" : "-"}
                    {transaction.quantity}
                  </td>

                  <td className="px-5 py-4">{transaction.previousStock}</td>
                  <td className="px-5 py-4 font-medium">
                    {transaction.newStock}
                  </td>
                  <td className="px-5 py-4 text-slate-500">
                    {transaction.note || "-"}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                    {new Date(transaction.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
