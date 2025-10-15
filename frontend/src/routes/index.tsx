import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Sidebar } from "../components/layouts/Sidebar";
import { Suppliers } from "../pages/supplier";
import { Customers } from "../pages/customer";
import { Products } from "../pages/product";
import { SaleOrders } from "../pages/sale-order";
import { PurchaseOrders } from "../pages/purchase-order";
import WarehousePage from "../pages/warehouse";

const Dashboard = () => <h2>Dashboard Page</h2>;

export const AppRouter = () => (
  <Router>
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ width: "16rem", borderRight: "1px solid #ddd" }}>
        <Sidebar />
      </div>

      <div style={{ flex: 1, padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/products" element={<Products />} />
          <Route path="/sale-orders" element={<SaleOrders />} />
          <Route path="/purchase-orders" element={<PurchaseOrders />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/warehouse" element={<WarehousePage />} />
        </Routes>
      </div>
    </div>
  </Router>
);
