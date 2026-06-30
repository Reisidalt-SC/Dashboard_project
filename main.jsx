import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { Router } from "react-router-dom";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import DashboardHome from "./pages/dashboardhome/dashboardhome.jsx";
import Transactions from "./pages/transactions/transactions.jsx";
import NewTransaction from "./pages/newtransaction/newtransaction.jsx";
import Calendar from "./pages/calendar/calendar.jsx";
import Goals from "./pages/goals/goals.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <DashboardHome />,
      },
      {
        path: "transactions",
        element: <Transactions />,
      },
      {
        path: "new-transaction",
        element: <NewTransaction />,
      },
      {
        path: "calendar",
        element: <Calendar />,
      },
      {
        path: "goals",
        element: <Goals />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
