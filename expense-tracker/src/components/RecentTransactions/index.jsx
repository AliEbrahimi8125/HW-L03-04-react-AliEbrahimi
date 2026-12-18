const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const RecentTransactions = ({ transactions }) => {
  if (transactions.length === 0) {
    return (
      <p className="text-slate-400">
        No transactions yet. Add some from the Transactions page.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {transactions.map((t) => (
        <li
          key={t.id}
          className="flex justify-between items-center border-b border-slate-700 pb-2"
        >
          <div>
            <p className="font-medium">{t.title}</p>
            <p className="text-xs text-slate-400">
              {t.category} · {new Date(t.date).toLocaleDateString()}
            </p>
          </div>
          <span className={t.type === "income" ? "text-green-400" : "text-red-400"}>
            {t.type === "income" ? "+" : "-"}
            {formatCurrency(t.amount)}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default RecentTransactions;
