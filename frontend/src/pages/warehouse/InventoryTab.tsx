import { useRef, useEffect, useState } from "react";
import { Product, Warehouse } from "../../types";

interface InventoryTabProps {
  products: Product[];
  warehouses: Warehouse[];
  inventory: {
    product_id: number;
    warehouse_id: number;
    quantity: number;
    min: number;
    max: number;
  }[];
}

export default function InventoryTab({
  products,
  warehouses,
  inventory,
}: InventoryTabProps) {
  const [search, setSearch] = useState("");
  const [warehouseFilter, setWarehouseFilter] = useState<number | "all">("all");

  // refs cho UI5 components
  const searchInputRef = useRef<any>(null);
  const warehouseSelectRef = useRef<any>(null);

  // Bắt sự kiện UI5-input cho tìm kiếm
  useEffect(() => {
    const input = searchInputRef.current;
    if (!input) return;
    const handler = (e: any) => setSearch(e.target.value);
    input.addEventListener("ui5-input", handler);
    return () => input.removeEventListener("ui5-input", handler);
  }, []);

  // Bắt sự kiện UI5-change cho select kho
  useEffect(() => {
    const select = warehouseSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      const val = e.detail.selectedOption.value;
      setWarehouseFilter(val === "all" ? "all" : Number(val));
    };
    select.addEventListener("ui5-change", handler);
    return () => select.removeEventListener("ui5-change", handler);
  }, []);

  // Lọc tồn kho theo kho và tên sản phẩm
  const filtered = inventory.filter((inv) => {
    const product = products.find((p) => p.product_id === inv.product_id);
    const matchName = product
      ? product.name.toLowerCase().includes(search.toLowerCase())
      : false;
    const matchWarehouse =
      warehouseFilter === "all" || inv.warehouse_id === warehouseFilter;
    return matchName && matchWarehouse;
  });

  // Lấy tên kho
  const getWarehouseName = (id: number) =>
    warehouses.find((w) => w.warehouse_id === id)?.name || "";

  // Tính giá trị tồn kho
  const getProduct = (id: number) => products.find((p) => p.product_id === id);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <ui5-input
          ref={searchInputRef}
          placeholder="Tìm kiếm sản phẩm..."
          value={search}
        />
        <ui5-select ref={warehouseSelectRef} value={String(warehouseFilter)}>
          <ui5-option value="all">Tất cả kho</ui5-option>
          {warehouses.map((w) => (
            <ui5-option key={w.warehouse_id} value={String(w.warehouse_id)}>
              {w.name}
            </ui5-option>
          ))}
        </ui5-select>
      </div>
      <ui5-table
        overflow-mode="Popin"
        no-data-text="Không có dữ liệu"
        accessible-name="Inventory Table"
      >
        <ui5-table-header-row slot="headerRow" sticky>
          <ui5-table-header-cell>Sản phẩm</ui5-table-header-cell>
          <ui5-table-header-cell>Kho</ui5-table-header-cell>
          <ui5-table-header-cell>Tồn kho</ui5-table-header-cell>
          <ui5-table-header-cell>Min/Max</ui5-table-header-cell>
          <ui5-table-header-cell>Đơn giá</ui5-table-header-cell>
          <ui5-table-header-cell>Giá trị</ui5-table-header-cell>
          <ui5-table-header-cell>Trạng thái</ui5-table-header-cell>
        </ui5-table-header-row>
        {filtered.map((inv, idx) => {
          const product = getProduct(inv.product_id);
          const value = product ? inv.quantity * product.price : 0;
          let status = "Bình thường";
          let statusColor = "green";
          if (inv.quantity < inv.min) {
            status = "Thấp";
            statusColor = "red";
          }
          return (
            <ui5-table-row key={idx}>
              <ui5-table-cell>
                <div>
                  <div style={{ fontWeight: "bold" }}>{product?.name}</div>
                  <div style={{ fontSize: 12, color: "#888" }}>
                    {product?.category}
                  </div>
                </div>
              </ui5-table-cell>
              <ui5-table-cell>
                {getWarehouseName(inv.warehouse_id)}
              </ui5-table-cell>
              <ui5-table-cell>
                <span
                  style={
                    inv.quantity < inv.min
                      ? { color: "red", fontWeight: "bold" }
                      : {}
                  }
                >
                  {inv.quantity}
                </span>
              </ui5-table-cell>
              <ui5-table-cell>
                {inv.min} / {inv.max}
              </ui5-table-cell>
              <ui5-table-cell>
                {product ? product.price.toLocaleString("vi-VN") + " đ" : ""}
              </ui5-table-cell>
              <ui5-table-cell>
                {value.toLocaleString("vi-VN") + " đ"}
              </ui5-table-cell>
              <ui5-table-cell>
                <span style={{ color: statusColor, fontWeight: "bold" }}>
                  {status}
                </span>
              </ui5-table-cell>
            </ui5-table-row>
          );
        })}
      </ui5-table>
    </div>
  );
}
