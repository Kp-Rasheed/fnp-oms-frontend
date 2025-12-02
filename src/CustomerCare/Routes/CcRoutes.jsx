import React from "react";
import { Route, Routes } from "react-router-dom";
import CcLogin from "../pages/CcLogin";
import Authentication from "../Authentication/Authentication";
import CcHome from "../pages/CcHome";
import OrderList from "../pages/OrderList";
import PNIAbandonedOrders from "../pages/PNIAbandonedOrders";
import PNCAbandonedOrders from "../pages/PNCAbandonedOrders";
import ProductCard from "../Components/ProductCard";
import CCDashboard from "../pages/CCDashboard";
// import DpHome from "../Pages/DpHome";
// import DpAssignedOrders from "../Pages/DpAssignedOrders";
// import DpAttemptedOrders from "../Pages/DpAttemptedOrders";
// import DpOutForDeliveryOrders from "../Pages/DpOutForDeliveryOrders";
// import DpDeliveredOrders from "../Pages/DpDeliveredOrders";

const CcRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/customer-care/login" element={<CcLogin />} />
        <Route
          path="/customer-care"
          element={
            <Authentication>
              <CcHome />
            </Authentication>
          }
        />
        <Route
          path="/customer-care/dashboard"
          element={
            <Authentication>
              <CCDashboard />
            </Authentication>
          }
        />
        <Route
          path="/customer-care/abandoned-orders"
          element={
            <Authentication>
              <OrderList />
            </Authentication>
          }
        />

        <Route
          path="/customer-care/abandoned-orders/:id"
          element={
            <Authentication>
              <ProductCard />
            </Authentication>
          }
        />
      </Routes>
    </div>
  );
};

export default CcRoutes;
