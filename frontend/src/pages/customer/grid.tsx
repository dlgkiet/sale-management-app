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
import { Customer } from "../../types";

interface Props {
  customers: Customer[];
  onAdd: () => void;
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
  onFilter: () => void;
}

const CustomerRow = ({
  customer,
  onView,
  onEdit,
  onDelete,
}: {
  customer: Customer;
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}) => {
  const viewBtnRef = useRef<Button>(null!);
  const editBtnRef = useRef<Button>(null!);
  const deleteBtnRef = useRef<Button>(null!);

  useEffect(() => {
    const btn = viewBtnRef.current;
    if (!btn) return;
    const handler = () => {
      onView(customer);
    };
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [customer, onView]);

  useEffect(() => {
    const btn = editBtnRef.current;
    if (!btn) return;
    const handler = () => onEdit(customer);
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [customer, onEdit]);

  useEffect(() => {
    const btn = deleteBtnRef.current;
    if (!btn) return;
    const handler = () => onDelete(customer);
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [customer, onDelete]);

  // Chuyển đổi status từ boolean sang string
  const statusValue = customer.status ? "1" : "0";

  return (
    <ui5-table-row key={customer.customerId} interactive>
      <ui5-table-cell>
        <ui5-label>{customer.customerId !== undefined ? customer.customerId : "N/A"}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>{customer.name}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>{customer.phone}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>{customer.email}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>{customer.address}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-select value={statusValue}>
          <ui5-option value="1">Đang hoạt động</ui5-option>
          <ui5-option value="0">Ngừng hợp tác</ui5-option>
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
          <ui5-button
            ref={editBtnRef}
            icon="edit"
            design="Emphasized"
            tooltip="Sửa"
          />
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

export const CustomersGrid = ({
  customers,
  onAdd,
  onView,
  onEdit,
  onDelete,
  onFilter,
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

  // Filter customers based on search term
  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)
  );

  return (
    <div>
      {/* Search + Add + Filter */}
      <div style={{ display: "flex", margin: "1rem 0", gap: "0.5rem" }}>
        <ui5-input
          ref={searchInputRef}
          placeholder="Tìm kiếm khách hàng..."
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
        no-data-text="Không có khách hàng nào"
        accessible-name="Customers Table"
      >
        <ui5-table-header-row slot="headerRow" sticky>
          <ui5-table-header-cell>ID</ui5-table-header-cell>
          <ui5-table-header-cell>Tên</ui5-table-header-cell>
          <ui5-table-header-cell>Điện thoại</ui5-table-header-cell>
          <ui5-table-header-cell>Email</ui5-table-header-cell>
          <ui5-table-header-cell>Địa chỉ</ui5-table-header-cell>
          <ui5-table-header-cell>Trạng thái</ui5-table-header-cell>
          <ui5-table-header-cell>Hành động</ui5-table-header-cell>
        </ui5-table-header-row>

        {filteredCustomers.map((customer) => (
          <CustomerRow
            key={customer.customerId}
            customer={customer}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ui5-table>
    </div>
  );
};
