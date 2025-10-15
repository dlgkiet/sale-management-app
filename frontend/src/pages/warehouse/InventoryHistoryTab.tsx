import { Product, Warehouse, InventoryTransaction } from "../../types";

interface Props {
  products: Product[];
  warehouses: Warehouse[];
  history: InventoryTransaction[];
}

export default function InventoryHistoryTab({
  products,
  warehouses,
  history,
}: Props) {
  const getProduct = (id: number) => products.find((p) => p.product_id === id);
  const getWarehouse = (id: number) =>
    warehouses.find((w) => w.warehouse_id === id);

  return (
    <div>
      <div style={{ fontWeight: "bold", marginBottom: 8 }}>
        Lịch sử xuất nhập kho
      </div>
      <ui5-table
        overflow-mode="Popin"
        no-data-text="Không có dữ liệu"
        accessible-name="Inventory History Table"
      >
        <ui5-table-header-row slot="headerRow" sticky>
          <ui5-table-header-cell>Ngày</ui5-table-header-cell>
          <ui5-table-header-cell>Loại</ui5-table-header-cell>
          <ui5-table-header-cell>Sản phẩm</ui5-table-header-cell>
          <ui5-table-header-cell>Kho</ui5-table-header-cell>
          <ui5-table-header-cell>Số lượng</ui5-table-header-cell>
          <ui5-table-header-cell>Tham chiếu</ui5-table-header-cell>
          <ui5-table-header-cell>Ghi chú</ui5-table-header-cell>
        </ui5-table-header-row>
        {history.map((item) => {
          const product = getProduct(item.product_id);
          const warehouse = getWarehouse(item.warehouse_id);
          return (
            <ui5-table-row key={item.transaction_id}>
              <ui5-table-cell>
                {new Date(item.transaction_date).toLocaleDateString("vi-VN")}
              </ui5-table-cell>
              <ui5-table-cell>
                {item.type === "Nhập kho" && (
                  <span
                    style={{
                      background: "#e0eaff",
                      color: "#1a73e8",
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    Nhập kho
                  </span>
                )}
                {item.type === "Xuất kho" && (
                  <span
                    style={{
                      background: "#ffeaea",
                      color: "#e81a1a",
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    Xuất kho
                  </span>
                )}
                {item.type === "Điều chỉnh" && (
                  <span
                    style={{
                      background: "#f5f5f5",
                      color: "#333",
                      padding: "2px 8px",
                      borderRadius: 4,
                    }}
                  >
                    Điều chỉnh
                  </span>
                )}
              </ui5-table-cell>
              <ui5-table-cell>
                <div style={{ fontWeight: "bold" }}>{product?.name}</div>
              </ui5-table-cell>
              <ui5-table-cell>{warehouse?.name}</ui5-table-cell>
              <ui5-table-cell>
                <span
                  style={{
                    color: item.quantity > 0 ? "green" : "red",
                    fontWeight: "bold",
                  }}
                >
                  {item.quantity > 0 ? "+" : ""}
                  {item.quantity}
                </span>
              </ui5-table-cell>
              <ui5-table-cell>
                {item.reference_type}
                {String(item.reference_id).padStart(3, "0")}
              </ui5-table-cell>
              <ui5-table-cell>{item.note}</ui5-table-cell>
            </ui5-table-row>
          );
        })}
      </ui5-table>
    </div>
  );
}
