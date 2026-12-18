import { useExpense } from "../../context/ExpenseContext.jsx";

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const TransactionList = ({ transactions }) => {
  const { dispatch } = useExpense();

  if (transactions.length === 0) {
    return (
      <div className="bg-slate-800 p-6 rounded-xl">
        <p className="text-slate-400">No transactions match your filters.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 p-6 rounded-xl overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="text-sm text-slate-400 border-b border-slate-700">
            <th className="pb-3">Title</th>
            <th className="pb-3">Category</th>
            <th className="pb-3">Date</th>
            <th className="pb-3">Amount</th>
            <th className="pb-3"></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id} className="border-b border-slate-700/50">
              <td className="py-3 font-medium">{t.title}</td>
              <td className="py-3 text-slate-400">{t.category}</td>
              <td className="py-3 text-slate-400">
                {new Date(t.date).toLocaleDateString()}
              </td>
              <td
                className={`py-3 font-semibold ${
                  t.type === "income" ? "text-green-400" : "text-red-400"
                }`}
              >
                {t.type === "income" ? "+" : "-"}
                {formatCurrency(t.amount)}
              </td>
              <td className="py-3 text-right">
                <button
                  onClick={() =>
                    dispatch({ type: "DELETE_TRANSACTION", payload: t.id })
                  }
                  className="text-red-400 hover:text-red-300 text-sm"
                  title="Delete"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionList;
