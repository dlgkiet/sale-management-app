import { useRef, useState, useEffect } from "react";
import "@ui5/webcomponents/dist/Button.js";
import "@ui5/webcomponents/dist/TabContainer.js";
import "@ui5/webcomponents/dist/Tab.js";
import { Product, Warehouse, InventoryTransaction } from "../../types";
import InventoryTab from "./InventoryTab";
import InventoryAdjustDialog from "./InventoryAdjustDialog";
import InventoryHistoryTab from "./InventoryHistoryTab";

export default function WarehousePage() {
  // Mock data
  const warehouses: Warehouse[] = [
    { warehouse_id: 1, name: "Kho chính", location: "Hà Nội" },
    { warehouse_id: 2, name: "Kho phụ", location: "TP.HCM" },
  ];

  const products: Product[] = [
    {
      product_id: 1,
      name: "Laptop Dell Inspiron",
      category: "Electronics",
      price: 15000000,
      unit: "cái",
    },
    {
      product_id: 2,
      name: "Điện thoại iPhone 15",
      category: "Electronics",
      price: 25000000,
      unit: "cái",
    },
    {
      product_id: 3,
      name: "Máy in Canon",
      category: "Office Equipment",
      price: 3000000,
      unit: "cái",
    },
    {
      product_id: 4,
      name: "Bàn làm việc",
      category: "Furniture",
      price: 2500000,
      unit: "cái",
    },
  ];

  // Tồn kho mẫu (có thể lấy từ API)
  const [inventory, setInventory] = useState([
    { product_id: 1, warehouse_id: 1, quantity: 25, min: 10, max: 50 },
    { product_id: 2, warehouse_id: 1, quantity: 8, min: 15, max: 30 },
    { product_id: 3, warehouse_id: 2, quantity: 12, min: 5, max: 20 },
    { product_id: 4, warehouse_id: 1, quantity: 18, min: 10, max: 25 },
  ]);

  // Lịch sử xuất nhập kho mẫu
  const [history, setHistory] = useState<InventoryTransaction[]>([
    {
      transaction_id: 1,
      transaction_date: "2024-01-16",
      type: "Xuất kho",
      product_id: 1,
      warehouse_id: 1,
      quantity: -1,
      reference_type: "SO",
      reference_id: 1,
      note: "Bán hàng cho khách",
    },
    {
      transaction_id: 2,
      transaction_date: "2024-01-15",
      type: "Nhập kho",
      product_id: 1,
      warehouse_id: 1,
      quantity: 2,
      reference_type: "PO",
      reference_id: 1,
      note: "Nhập hàng từ nhà cung cấp",
    },
    {
      transaction_id: 3,
      transaction_date: "2024-01-16",
      type: "Xuất kho",
      product_id: 2,
      warehouse_id: 1,
      quantity: -1,
      reference_type: "SO",
      reference_id: 1,
      note: "Bán hàng cho khách",
    },
    {
      transaction_id: 4,
      transaction_date: "2024-01-20",
      type: "Điều chỉnh",
      product_id: 3,
      warehouse_id: 2,
      quantity: -2,
      reference_type: "ADJ",
      reference_id: 1,
      note: "Điều chỉnh tồn kho",
    },
  ]);

  // Dialog state
  const [adjustDialogOpen, setAdjustDialogOpen] = useState(false);
  const adjustBtnRef = useRef<any>(null);

  // Bắt sự kiện click cho ui5-button bằng ref + addEventListener
  useEffect(() => {
    const btn = adjustBtnRef.current;
    if (!btn) return;
    const handler = () => setAdjustDialogOpen(true);
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, []);

  return (
    <section style={{ padding: "1rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Kho hàng</h2>
          <p style={{ color: "gray", margin: 0 }}>
            Theo dõi và quản lý tồn kho sản phẩm
          </p>
        </div>
        <ui5-button ref={adjustBtnRef} design="Emphasized">
          + Điều chỉnh tồn kho
        </ui5-button>
      </div>
      <ui5-tabcontainer>
        <ui5-tab text="Tồn kho">
          <InventoryTab
            products={products}
            warehouses={warehouses}
            inventory={inventory}
          />
        </ui5-tab>
        <ui5-tab text="Lịch sử xuất nhập">
          <InventoryHistoryTab
            products={products}
            warehouses={warehouses}
            history={history}
          />
        </ui5-tab>
      </ui5-tabcontainer>
      <InventoryAdjustDialog
        open={adjustDialogOpen}
        onClose={() => setAdjustDialogOpen(false)}
        products={products}
        warehouses={warehouses}
        onAdjust={(data) => {
          // Xử lý điều chỉnh tồn kho ở đây
          setAdjustDialogOpen(false);
        }}
      />
    </section>
  );
}
