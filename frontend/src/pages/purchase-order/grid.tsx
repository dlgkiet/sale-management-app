import "@ui5/webcomponents/dist/Input.js";
import "@ui5/webcomponents/dist/Button.js";
import "@ui5/webcomponents/dist/Table.js";
import "@ui5/webcomponents/dist/TableRow.js";
import "@ui5/webcomponents/dist/TableCell.js";
import "@ui5/webcomponents/dist/TableHeaderRow.js";
import "@ui5/webcomponents/dist/TableHeaderCell.js";
import "@ui5/webcomponents/dist/Label.js";
import "@ui5/webcomponents-icons/dist/add.js";
import "@ui5/webcomponents-icons/dist/search.js";
import "@ui5/webcomponents-icons/dist/filter.js";
import "@ui5/webcomponents-icons/dist/inspect.js";
import "@ui5/webcomponents-icons/dist/edit.js";
import "@ui5/webcomponents-icons/dist/delete.js";
import { useEffect, useRef, useState } from "react";
import Button from "@ui5/webcomponents/dist/Button.js";
import { PurchaseOrder, Supplier, OrderStatus } from "../../types";

interface Props {
  purchas_orders: PurchaseOrder[];
  suppliers: Supplier[];
  orderStatusList: OrderStatus[];
  onAdd: () => void;
  onView: (purchas_order: PurchaseOrder) => void;
  onDelete: (purchas_order: PurchaseOrder) => void;
  onFilter: () => void;
  onUpdateStatus: (so_id: number, newStatus: number) => void; // thêm dòng này
}

const PurchaseOrderRow = ({
  purchas_order,
  suppliers,
  orderStatusList,
  onView,
  onDelete,
  onUpdateStatus, // thêm dòng này
}: {
  purchas_order: PurchaseOrder;
  suppliers: Supplier[];
  orderStatusList: OrderStatus[];
  onView: (purchas_order: PurchaseOrder) => void;
  onDelete: (purchas_order: PurchaseOrder) => void;
  onUpdateStatus: (so_id: number, newStatus: number) => void; // thêm dòng này
}) => {
  const viewBtnRef = useRef<Button>(null!);
  // const editBtnRef = useRef<Button>(null!);
  const deleteBtnRef = useRef<Button>(null!);
  const statusSelectRef = useRef<any>(null);

  useEffect(() => {
    const btn = viewBtnRef.current;
    if (!btn) return;
    const handler = () => onView(purchas_order);
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [purchas_order, onView]);

  /* useEffect(() => {
    const btn = editBtnRef.current;
    if (!btn) return;
    const handler = () => onEdit(purchas_order);
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [purchas_order, onEdit]); */

  useEffect(() => {
    const btn = deleteBtnRef.current;
    if (!btn) return;
    const handler = () => onDelete(purchas_order);
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [purchas_order, onDelete]);

  // Tìm tên nhà cung cấp
  const supplier = suppliers.find(
    (c) => c.supplier_id === purchas_order.supplier_id
  );
  const status = orderStatusList.find((s) => s.status_id === purchas_order.status);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);

  // Handler khi đổi trạng thái
  useEffect(() => {
    const select = statusSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      const newStatus = Number(e.target.value);
      onUpdateStatus(purchas_order.po_id, newStatus); // gọi cập nhật state
    };
    select.addEventListener("ui5-change", handler);
    return () => select.removeEventListener("ui5-change", handler);
  }, [purchas_order, onUpdateStatus]);

  return (
    <ui5-table-row key={purchas_order.po_id} interactive>
      <ui5-table-cell>
        <ui5-label>{purchas_order.po_id}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>{purchas_order.po_date}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>{formatCurrency(purchas_order.total_amount)}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>
          {supplier ? supplier.name : purchas_order.supplier_id}
        </ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-select ref={statusSelectRef} value={String(purchas_order.status)}>
          {orderStatusList.map((status) => (
            <ui5-option key={status.status_id} value={String(status.status_id)}>
              {status.status_name}
            </ui5-option>
          ))}
        </ui5-select>
      </ui5-table-cell>
      <ui5-table-cell>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <ui5-button
            ref={viewBtnRef}
            icon="inspect"
            design="Default"
            tooltip="Xem"
          />
          {/* <ui5-button
            ref={editBtnRef}
            icon="edit"
            design="Emphasized"
            tooltip="Sửa"
          /> */}
          <ui5-button
            ref={deleteBtnRef}
            icon="delete"
            design="Negative"
            tooltip="Xóa"
          />
        </div>
      </ui5-table-cell>
    </ui5-table-row>
  );
};

export const PurchaseOrdersGrid = ({
  purchas_orders,
  suppliers,
  orderStatusList,
  onAdd,
  onView,
  /* onEdit, */
  onDelete,
  onFilter,
  onUpdateStatus, // thêm dòng này
}: Props) => {
  const [searchTerm, setSearchTerm] = useState("");

  // refs
  const addBtnRef = useRef<Button>(null!);
  const filterBtnRef = useRef<Button>(null!);
  const searchInputRef = useRef<any>(null!);

  // gắn sự kiện cho Add
  useEffect(() => {
    const btn = addBtnRef.current;
    if (!btn) return;
    const handler = () => onAdd();
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [onAdd]);

  // gắn sự kiện cho Filter
  useEffect(() => {
    const btn = filterBtnRef.current;
    if (!btn) return;
    const handler = () => onFilter();
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [onFilter]);

  // Gắn sự kiện cho Search Input
  useEffect(() => {
    const input = searchInputRef.current;
    if (!input) return;

    const handler = (e: any) => {
      setSearchTerm(e.target.value);
    };

    // UI5 Input sử dụng 'ui5-input' event thay vì 'input'
    input.addEventListener("ui5-input", handler);
    return () => input.removeEventListener("ui5-input", handler);
  }, []);

  // Filter sale orders based on search term
  const filteredPurchaseOrders = purchas_orders.filter((order) => {
    const supplier = suppliers.find((c) => c.supplier_id === order.supplier_id);
    const supplierName = supplier ? supplier.name.toLowerCase() : "";
    return (
      order.po_id.toString().includes(searchTerm) ||
      supplierName.includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div>
      {/* Search + Add + Filter */}
      <div style={{ display: "flex", margin: "1rem 0", gap: "0.5rem" }}>
        <ui5-input
          ref={searchInputRef}
          placeholder="Tìm kiếm đơn hàng..."
          value={searchTerm}
          show-clear-icon
          type="Search"
        >
          <ui5-icon slot="icon" name="search"></ui5-icon>
        </ui5-input>

        <div style={{ marginLeft: "auto", display: "flex", gap: "0.5rem" }}>
          <ui5-button ref={filterBtnRef} icon="filter" design="Default">
            Lọc
          </ui5-button>

          <ui5-button ref={addBtnRef} icon="add" design="Positive">
            Thêm
          </ui5-button>
        </div>
      </div>

      {/* Table */}
      <ui5-table
        overflow-mode="Popin"
        no-data-text="Không có đơn hàng nào"
        accessible-name="Sale Orders Table"
      >
        <ui5-table-header-row slot="headerRow" sticky>
          <ui5-table-header-cell>ID</ui5-table-header-cell>
          <ui5-table-header-cell>Ngày</ui5-table-header-cell>
          <ui5-table-header-cell>Tổng tiền</ui5-table-header-cell>
          <ui5-table-header-cell>Nhà cung cấp</ui5-table-header-cell>
          <ui5-table-header-cell>Trạng thái</ui5-table-header-cell>
          <ui5-table-header-cell>Hành động</ui5-table-header-cell>
        </ui5-table-header-row>

        {filteredPurchaseOrders.map((order) => (
          <PurchaseOrderRow
            key={order.po_id}
            purchas_order={order}
            suppliers={suppliers}
            orderStatusList={orderStatusList}
            onView={onView}
            onDelete={onDelete}
            onUpdateStatus={onUpdateStatus} // thêm dòng này
          />
        ))}
      </ui5-table>
    </div>
  );
};
