
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductsPage from "./Ecommerce.jsx";
import PaymentPage from "../pages/paymentspage.jsx";
import Register from "./Registrtion.jsx";

const router = createBrowserRouter([
  { path: "/", element: <Register /> },
  {  path :"/products", element: <ProductsPage /> },
  { path: "/payment", element: <PaymentPage /> }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
