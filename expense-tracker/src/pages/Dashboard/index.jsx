import { useMemo } from "react";
import { useExpense } from "../../context/ExpenseContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import DataCard from "../../components/DataCard/index.jsx";
import ChartCard from "../../components/ChartCard/index.jsx";
import CategoryPieChart from "../../components/CategoryPieChart/index.jsx";
import IncomeChart from "../../components/IncomeChart/index.jsx";
import RecentTransactions from "../../components/RecentTransactions/index.jsx";

const formatCurrency = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const Dashboard = () => {
  const { user } = useAuth();
  const { state } = useExpense();

  const { totalIncome, totalExpense, balance, recent, expenseCount, txCount } = useMemo(() => {
    const income = state.transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expense = state.transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);

    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
      recent: state.transactions.slice(0, 5),
      expenseCount: state.transactions.filter((t) => t.type === "expense").length,
      txCount: state.transactions.length,
    };
  }, [state.transactions]);

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 p-6 rounded-xl">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-indigo-200 mt-1">I kept your wallet safe.</p>
      </div>

      {/* Data */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DataCard label="Total Income" value={formatCurrency(totalIncome)} color="text-green-400" />
        <DataCard label="Total Expenses" value={formatCurrency(totalExpense)} color="text-red-400" />
        <DataCard label="Balance" value={formatCurrency(balance)} color="text-indigo-400" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard
          title="Expenses by Category"
          empty={expenseCount === 0 ? "No expense data yet." : null}
        >
          <CategoryPieChart transactions={state.transactions} />
        </ChartCard>

        <ChartCard
          title="Income vs Expenses Over Time"
          empty={txCount === 0 ? "No transaction data yet." : null}
        >
          <IncomeChart transactions={state.transactions} />
        </ChartCard>
      </div>

      {/* Recent */}
      <div className="bg-slate-800 p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
        <RecentTransactions transactions={recent} />
      </div>
    </div>
  );
};

export default Dashboard;
