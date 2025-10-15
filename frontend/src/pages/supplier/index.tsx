import { useEffect, useRef, useState } from "react";
import "@ui5/webcomponents/dist/Button.js";
import "@ui5/webcomponents-icons/dist/download.js";
import "@ui5/webcomponents-icons/dist/upload.js";
import { SuppliersGrid } from "./grid";
import {
  ViewSupplierDialog,
  EditSupplierDialog,
  DeleteSupplierDialog,
  AddSupplierDialog,
} from "./dialog";
import { Supplier } from "../../types";
import { ExportDialog } from "./export";
import { FilterDialog } from "./filter";
import { ImportDialog } from "./import";

export const Suppliers = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      supplier_id: 1,
      name: "Công ty A",
      phone: "0123456789",
      email: "a@example.com",
      address: "Hà Nội",
      status: 1,
    },
    {
      supplier_id: 2,
      name: "Công ty B",
      phone: "0987654321",
      email: "b@example.com",
      address: "TP.HCM",
      status: 0,
    },
  ]);

  // Dialog states
  const [viewDialog, setViewDialog] = useState({
    open: false,
    supplier: null as Supplier | null,
  });
  const [editDialog, setEditDialog] = useState({
    open: false,
    supplier: null as Supplier | null,
  });
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    supplier: null as Supplier | null,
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
  const handleView = (supplier: Supplier) => {
    setViewDialog({ open: true, supplier });
  };

  const handleEdit = (supplier: Supplier) => {
    setEditDialog({ open: true, supplier });
  };

  const handleDelete = (supplier: Supplier) => {
    setDeleteDialog({ open: true, supplier });
  };

  const handleAdd = () => {
    setAddDialog({ open: true });
  };

  const handleFilter = () => {
    setFilterDialog({ open: true });
  };

  // Dialog actions
  const handleSaveEdit = (updatedSupplier: Supplier) => {
    setSuppliers((prev) =>
      prev.map((s) =>
        s.supplier_id === updatedSupplier.supplier_id ? updatedSupplier : s
      )
    );
    console.log("Đã cập nhật:", updatedSupplier);
  };

  const handleConfirmDelete = (supplier: Supplier) => {
    setSuppliers((prev) =>
      prev.filter((s) => s.supplier_id !== supplier.supplier_id)
    );
    console.log("Đã xóa:", supplier.name);
  };

  const handleAddNew = (newSupplier: Omit<Supplier, "supplier_id">) => {
    const maxId = Math.max(...suppliers.map((s) => s.supplier_id), 0);
    const supplier: Supplier = {
      ...newSupplier,
      supplier_id: maxId + 1,
    };
    setSuppliers((prev) => [...prev, supplier]);
    console.log("Đã thêm:", supplier);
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
          <h2 style={{ margin: 0 }}>Nhà cung cấp</h2>
          <p
            style={{
              marginBottom: "1rem",
              fontSize: "0.875rem",
              color: "gray",
            }}
          >
            Quản lý danh sách nhà cung cấp trong hệ thống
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
      <SuppliersGrid
        suppliers={suppliers}
        onAdd={handleAdd}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onFilter={handleFilter}
      />

      {/* Dialogs */}
      <ViewSupplierDialog
        open={viewDialog.open}
        supplier={viewDialog.supplier}
        onClose={() => setViewDialog({ open: false, supplier: null })}
      />

      <EditSupplierDialog
        open={editDialog.open}
        supplier={editDialog.supplier}
        onSave={handleSaveEdit}
        onClose={() => setEditDialog({ open: false, supplier: null })}
      />

      <DeleteSupplierDialog
        open={deleteDialog.open}
        supplier={deleteDialog.supplier}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteDialog({ open: false, supplier: null })}
      />

      <AddSupplierDialog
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
