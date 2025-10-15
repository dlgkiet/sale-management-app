import { useEffect, useRef, useState } from "react";
import "@ui5/webcomponents/dist/Button.js";
import "@ui5/webcomponents-icons/dist/download.js";
import "@ui5/webcomponents-icons/dist/upload.js";
import { ProductsGrid } from "./grid";
import {
  ViewProductDialog,
  EditProductDialog,
  DeleteProductDialog,
  AddProductDialog,
} from "./dialog";
import { Product } from "../../types";
import { ExportDialog } from "./export";
import { FilterDialog } from "./filter";
import { ImportDialog } from "./import";

export const Products = () => {
  const [products, setProducts] = useState<Product[]>([
    {
      product_id: 1,
      name: "Máy in Canon",
      category: "Office Equipment",
      price: 3000000,
      unit: "chiếc",
    },
    {
      product_id: 2,
      name: "Laptop Dell Inspiron",
      category: "Electronics",
      price: 15000000,
      unit: "chiếc",
    },
    {
      product_id: 3,
      name: "Ghế văn phòng",
      category: "Furniture",
      price: 1500000,
      unit: "chiếc",
    },
  ]);

  // Dialog states
  const [viewDialog, setViewDialog] = useState({
    open: false,
    product: null as Product | null,
  });
  const [editDialog, setEditDialog] = useState({
    open: false,
    product: null as Product | null,
  });
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    product: null as Product | null,
  });
  const [addDialog, setAddDialog] = useState({ open: false });
  const [importDialog, setImportDialog] = useState({ open: false });
  const [exportDialog, setExportDialog] = useState({ open: false });
  const [filterDialog, setFilterDialog] = useState({ open: false });

  // refs cho button
  const importBtnRef = useRef<any>(null);
  const exportBtnRef = useRef<any>(null);

  useEffect(() => {
    const btn = importBtnRef.current;
    if (!btn) return;
    const handler = () => setImportDialog({ open: true });
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, []);

  useEffect(() => {
    const btn = exportBtnRef.current;
    if (!btn) return;
    const handler = () => setExportDialog({ open: true });
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, []);

  // Dialog handlers
  const handleView = (product: Product) => {
    setViewDialog({ open: true, product });
  };

  const handleEdit = (product: Product) => {
    setEditDialog({ open: true, product });
  };

  const handleDelete = (product: Product) => {
    setDeleteDialog({ open: true, product });
  };

  const handleAdd = () => {
    setAddDialog({ open: true });
  };

  const handleFilter = () => {
    setFilterDialog({ open: true });
  };

  // Dialog actions
  const handleSaveEdit = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((s) =>
        s.product_id === updatedProduct.product_id ? updatedProduct : s
      )
    );
    console.log("Đã cập nhật:", updatedProduct);
  };

  const handleConfirmDelete = (product: Product) => {
    setProducts((prev) =>
      prev.filter((s) => s.product_id !== product.product_id)
    );
    console.log("Đã xóa:", product.name);
  };

  const handleAddNew = (newProduct: Omit<Product, "product_id">) => {
    const maxId = Math.max(...products.map((s) => s.product_id), 0);
    const product: Product = {
      ...newProduct,
      product_id: maxId + 1,
    };
    setProducts((prev) => [...prev, product]);
    console.log("Đã thêm:", product);
  };

  const handleApplyFilter = (filters: any) => {
    console.log("Áp dụng bộ lọc:", filters);
    // Implement filter logic here
  };

  return (
    <section style={{ padding: "1rem" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
          borderBottom: "1px solid #ddd",
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Sản phẩm</h2>
          <p
            style={{
              marginBottom: "1rem",
              fontSize: "0.875rem",
              color: "gray",
            }}
          >
            Quản lý danh sách sản phẩm trong hệ thống
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <ui5-button ref={importBtnRef} icon="upload" design="Emphasized">
            Import
          </ui5-button>
          <ui5-button ref={exportBtnRef} icon="download" design="Emphasized">
            Export
          </ui5-button>
        </div>
      </div>

      {/* Grid */}
      <ProductsGrid
        products={products}
        onAdd={handleAdd}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onFilter={handleFilter}
      />
      
      {/* Dialogs */}
      <ViewProductDialog
        open={viewDialog.open}
        product={viewDialog.product}
        onClose={() => setViewDialog({ open: false, product: null })}
      />

      <EditProductDialog
        open={editDialog.open}
        product={editDialog.product}
        onSave={handleSaveEdit}
        onClose={() => setEditDialog({ open: false, product: null })}
      />

      <DeleteProductDialog
        open={deleteDialog.open}
        product={deleteDialog.product}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteDialog({ open: false, product: null })}
      />

      <AddProductDialog
        open={addDialog.open}
        onAdd={handleAddNew}
        onClose={() => setAddDialog({ open: false })}
      />

      <ImportDialog
        open={importDialog.open}
        onClose={() => setImportDialog({ open: false })}
      />

      <ExportDialog
        open={exportDialog.open}
        onClose={() => setExportDialog({ open: false })}
      />

      <FilterDialog
        open={filterDialog.open}
        onApplyFilter={handleApplyFilter}
        onClose={() => setFilterDialog({ open: false })}
      />
    </section>
  );
};
