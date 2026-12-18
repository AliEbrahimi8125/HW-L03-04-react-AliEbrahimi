import { createBrowserRouter, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

import Layout from "../Layout/main/index.jsx";
import PrivateLayout from "../Layout/private/index.jsx";

import Login from "../pages/Login/index.jsx";
import Dashboard from "../pages/Dashboard/index.jsx";
import Transactions from "../pages/Transactions/index.jsx";
import Wallets from "../pages/Wallets/index.jsx";
import Reminders from "../pages/Reminders/index.jsx";
import Error from "../pages/Error/index.jsx";

const RequireAuth = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

export const router = createBrowserRouter([
  // Public
  {
    path: "/login",
    element: <Login />,
    errorElement: <Error />,
  },

  // Authorized
  {
    path: "/",
    element: (
      <RequireAuth>
        <PrivateLayout />
      </RequireAuth>
    ),
    errorElement: <Error />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "transactions", element: <Transactions /> },
      { path: "wallets", element: <Wallets /> },
      { path: "reminders", element: <Reminders /> },
    ],
  },

  // Optional public
  {
    path: "/about",
    element: <Layout />,
    errorElement: <Error />,
    children: [{ index: true, element: <div className="p-8">About page</div> }],
  },
]);
