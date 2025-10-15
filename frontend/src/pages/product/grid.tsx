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
import { Product } from "../../types";

interface Props {
  products: Product[];
  onAdd: () => void;
  onView: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onFilter: () => void;
}

const ProductRow = ({
  product,
  onView,
  onEdit,
  onDelete,
}: {
  product: Product;
  onView: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}) => {
  const viewBtnRef = useRef<Button>(null!);
  const editBtnRef = useRef<Button>(null!);
  const deleteBtnRef = useRef<Button>(null!);

  useEffect(() => {
    const btn = viewBtnRef.current;
    if (!btn) return;
    const handler = () => onView(product);
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [product, onView]);

  useEffect(() => {
    const btn = editBtnRef.current;
    if (!btn) return;
    const handler = () => onEdit(product);
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [product, onEdit]);

  useEffect(() => {
    const btn = deleteBtnRef.current;
    if (!btn) return;
    const handler = () => onDelete(product);
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [product, onDelete]);

  return (
    <ui5-table-row key={product.product_id} interactive>
      <ui5-table-cell>
        <ui5-label>{product.product_id}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>{product.name}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>{product.category}</ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>
          {new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(product.price)}
        </ui5-label>
      </ui5-table-cell>
      <ui5-table-cell>
        <ui5-label>{product.unit}</ui5-label>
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

export const ProductsGrid = ({
  products,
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

  // Filter products based on search term
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Search + Add + Filter */}
      <div style={{ display: "flex", margin: "1rem 0", gap: "0.5rem" }}>
        <ui5-input
          ref={searchInputRef}
          placeholder="Tìm kiếm sản phẩm..."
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
        no-data-text="Không có sản phẩm nào"
        accessible-name="Products Table"
      >
        <ui5-table-header-row slot="headerRow" sticky>
          <ui5-table-header-cell>ID</ui5-table-header-cell>
          <ui5-table-header-cell>Tên sản phẩm</ui5-table-header-cell>
          <ui5-table-header-cell>Danh mục</ui5-table-header-cell>
          <ui5-table-header-cell>Giá bán</ui5-table-header-cell>
          <ui5-table-header-cell>Đơn vị tính</ui5-table-header-cell>
          <ui5-table-header-cell>Hành động</ui5-table-header-cell>
        </ui5-table-header-row>

        {filteredProducts.map((product) => (
          <ProductRow
            key={product.product_id}
            product={product}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ui5-table>
    </div>
  );
};
