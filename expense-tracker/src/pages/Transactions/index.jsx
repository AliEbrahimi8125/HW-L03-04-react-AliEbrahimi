import { useState, useMemo } from "react";
import { useExpense } from "../../context/ExpenseContext.jsx";
import TransactionForm from "../../components/TransactionForm/index.jsx";
import FilterBar from "../../components/FilterBar/index.jsx";
import TransactionList from "../../components/TransactionList/index.jsx";

const Transactions = () => {
  const { state } = useExpense();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return state.transactions.filter((t) => {
      const matchesSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        String(t.amount).includes(q);

      const matchesCategory =
        categoryFilter === "all" || t.category === categoryFilter;

      const matchesType = typeFilter === "all" || t.type === typeFilter;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [state.transactions, search, categoryFilter, typeFilter]);

  return (
    <div className="space-y-6">
      <TransactionForm />
      <FilterBar
        search={search}
        setSearch={setSearch}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        categories={state.categories}
      />
      <TransactionList transactions={filtered} />
    </div>
  );
};

export default Transactions;
