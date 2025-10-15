import { useEffect, useRef, useState } from "react";
import "@ui5/webcomponents/dist/Button.js";
import "@ui5/webcomponents-icons/dist/download.js";
import "@ui5/webcomponents-icons/dist/upload.js";
import { CustomersGrid } from "./grid";
import {
  ViewCustomerDialog,
  EditCustomerDialog,
  DeleteCustomerDialog,
  AddCustomerDialog,
} from "./dialog";
import { Customer } from "../../types";
import { ExportDialog } from "./export";
import { FilterDialog } from "./filter";
import { ImportDialog } from "./import";
import {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../../api/api";

export const Customers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dialog states
  const [viewDialog, setViewDialog] = useState({
    open: false,
    customer: null as Customer | null,
  });
  const [editDialog, setEditDialog] = useState({
    open: false,
    customer: null as Customer | null,
  });
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    customer: null as Customer | null,
  });
  const [addDialog, setAddDialog] = useState({ open: false });
  const [importDialog, setImportDialog] = useState({ open: false });
  const [exportDialog, setExportDialog] = useState({ open: false });
  const [filterDialog, setFilterDialog] = useState({ open: false });

  // refs cho button
  const importBtnRef = useRef<any>(null);
  const exportBtnRef = useRef<any>(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllCustomers();
      setCustomers(data);
    } catch (err) {
      setError("Lỗi khi tải danh sách khách hàng: " + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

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
  const handleView = async (customer: Customer) => {
    if (!customer || !customer.customerId) {
      setError("Không thể xem: ID khách hàng không hợp lệ");
      return;
    }
    try {
      const data = await getCustomerById(customer.customerId);
      setViewDialog({ open: true, customer: data });
    } catch (err) {
      setError("Lỗi khi xem khách hàng: " + (err as Error).message);
    }
  };

  const handleEdit = async (customer: Customer) => {
    if (!customer || !customer.customerId) {
      setError("Không thể sửa: ID khách hàng không hợp lệ");
      return;
    }
    try {
      const data = await getCustomerById(customer.customerId);
      setEditDialog({ open: true, customer: data });
    } catch (err) {
      setError("Lỗi khi sửa khách hàng: " + (err as Error).message);
    }
  };

  const handleDelete = (customer: Customer) => {
    if (!customer || !customer.customerId) {
      setError("Không thể xóa: ID khách hàng không hợp lệ");
      return;
    }
    setDeleteDialog({ open: true, customer });
  };

  const handleAdd = () => {
    setAddDialog({ open: true });
  };

  const handleFilter = () => {
    setFilterDialog({ open: true });
  };

  // Dialog actions
  const handleSaveEdit = async (updatedCustomer: Customer) => {
    if (!updatedCustomer || !updatedCustomer.customerId) {
      setError("Không thể lưu: ID khách hàng không hợp lệ");
      return;
    }
    try {
      await updateCustomer(updatedCustomer.customerId, updatedCustomer);
      setEditDialog({ open: false, customer: null });
      fetchCustomers();
    } catch (err) {
      setError("Lỗi khi cập nhật: " + (err as Error).message);
    }
  };

  const handleConfirmDelete = async (customer: Customer) => {
    if (!customer || !customer.customerId) {
      setError("Không thể xóa: ID khách hàng không hợp lệ");
      return;
    }
    try {
      await deleteCustomer(customer.customerId);
      setDeleteDialog({ open: false, customer: null });
      fetchCustomers();
    } catch (err) {
      setError("Lỗi khi xóa: " + (err as Error).message);
    }
  };

  const handleAddNew = async (newCustomer: Omit<Customer, "customerId">) => {
    try {
      await createCustomer(newCustomer);
      setAddDialog({ open: false });
      fetchCustomers();
    } catch (err) {
      setError("Lỗi khi thêm: " + (err as Error).message);
    }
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
          <h2 style={{ margin: 0 }}>Khách hàng</h2>
          <p
            style={{
              marginBottom: "1rem",
              fontSize: "0.875rem",
              color: "gray",
            }}
          >
            Quản lý danh sách khách hàng trong hệ thống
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
      {/* Hiển thị loading/error ở đây thay vì return sớm */}
      {loading && (
        <div style={{ textAlign: "center", padding: "2rem" }}>Đang tải...</div>
      )}

      {error && !loading && (
        <div style={{ color: "red", padding: "1rem", background: "#fee" }}>
          Lỗi: {error}
        </div>
      )}

      {/* Grid chỉ hiển thị khi không loading và không error */}
      {!loading && !error && (
        <CustomersGrid
          customers={customers}
          onAdd={handleAdd}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onFilter={handleFilter}
        />
      )}

      {/* Dialogs */}
      <ViewCustomerDialog
        open={viewDialog.open}
        customer={viewDialog.customer}
        onClose={() => setViewDialog({ open: false, customer: null })}
      />

      <EditCustomerDialog
        open={editDialog.open}
        customer={editDialog.customer}
        onSave={handleSaveEdit}
        onClose={() => setEditDialog({ open: false, customer: null })}
      />

      <DeleteCustomerDialog
        open={deleteDialog.open}
        customer={deleteDialog.customer}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteDialog({ open: false, customer: null })}
      />

      <AddCustomerDialog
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
