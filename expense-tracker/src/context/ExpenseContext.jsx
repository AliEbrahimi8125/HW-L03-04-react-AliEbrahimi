import { createContext, useContext, useReducer, useEffect } from "react";
import { useAuth } from "./AuthContext.jsx";

export const ExpenseContext = createContext();

const defaultState = {
  transactions: [],
  categories: ["Food", "Transport", "Bills", "Fun", "Rent", "Salary"],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "LOAD":
      return action.payload;

    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((x) => x.id !== action.payload),
      };

    case "ADD_CATEGORY":
      if (state.categories.includes(action.payload)) return state;
      return { ...state, categories: [...state.categories, action.payload] };

    default:
      return state;
  }
};

export const ExpenseProvider = ({ children }) => {
  const { user } = useAuth();
  const [state, dispatch] = useReducer(reducer, defaultState);

  useEffect(() => {
    if (!user) return;
    const key = `expense-${user.id}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      dispatch({ type: "LOAD", payload: JSON.parse(saved) });
    } else {
      dispatch({ type: "LOAD", payload: defaultState });
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const key = `expense-${user.id}`;
    localStorage.setItem(key, JSON.stringify(state));
  }, [state, user]);

  return (
    <ExpenseContext.Provider value={{ state, dispatch }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => useContext(ExpenseContext);
