import { useEffect, useRef, useState } from "react";
import "@ui5/webcomponents/dist/Button.js";
import "@ui5/webcomponents-icons/dist/download.js";
import "@ui5/webcomponents-icons/dist/upload.js";
import { PurchaseOrdersGrid } from "./grid";
import {
  ViewPurchaseOrderDialog,
  EditPurchaseOrderDialog,
  DeletePurchaseOrderDialog,
  AddPurchaseOrderDialog,
} from "./dialog";
import {
  PurchaseOrder,
  PurchaseOrderDetail,
  Supplier,
  OrderStatus,
  Product,
} from "../../types";
import { ExportDialog } from "./export";
import { FilterDialog } from "./filter";
import { ImportDialog } from "./import";

export const PurchaseOrders = () => {
  const orderStatusList: OrderStatus[] = [
    { status_id: 0, status_name: "Chờ xử lý" },
    { status_id: 1, status_name: "Đang xử lý" },
    { status_id: 2, status_name: "Hoàn thành" },
    { status_id: 3, status_name: "Đã hủy" },
  ];

  const [purchas_orders, setPurchaseOrders] = useState<PurchaseOrder[]>([
    {
      po_id: 1,
      po_date: "2024-06-01",
      status: 1,
      total_amount: 1000000,
      supplier_id: 1,
      details: [
        {
          po_detail_id: 1,
          po_id: 1,
          product_id: 1,
          quantity: 2,
          unit_price: 200000,
        },
        {
          po_detail_id: 2,
          po_id: 1,
          product_id: 2,
          quantity: 1,
          unit_price: 600000,
        },
      ],
    },
    {
      po_id: 2,
      po_date: "02-06-2024",
      status: 0,
      total_amount: 1000000,
      supplier_id: 2,
      details: [
        {
          po_detail_id: 1,
          po_id: 1,
          product_id: 1,
          quantity: 2,
          unit_price: 200000,
        },
        {
          po_detail_id: 2,
          po_id: 1,
          product_id: 2,
          quantity: 1,
          unit_price: 600000,
        },
      ],
    },
    {
      po_id: 3,
      po_date: "02-06-2024",
      status: 2,
      total_amount: 1000000,
      supplier_id: 2,
      details: [
        {
          po_detail_id: 1,
          po_id: 1,
          product_id: 1,
          quantity: 2,
          unit_price: 200000,
        },
        {
          po_detail_id: 2,
          po_id: 1,
          product_id: 2,
          quantity: 1,
          unit_price: 600000,
        },
      ],
    },
    {
      po_id: 4,
      po_date: "02-06-2024",
      status: 3,
      total_amount: 1000000,
      supplier_id: 1,
      details: [
        {
          po_detail_id: 1,
          po_id: 1,
          product_id: 1,
          quantity: 2,
          unit_price: 200000,
        },
        {
          po_detail_id: 2,
          po_id: 1,
          product_id: 2,
          quantity: 1,
          unit_price: 600000,
        },
      ],
    },
  ]);

  const suppliers: Supplier[] = [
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
  ];

  const products: Product[] = [
    {
      product_id: 1,
      name: "Sản phẩm A",
      category: "Loại 1",
      price: 200000,
      unit: "cái",
    },
    {
      product_id: 2,
      name: "Sản phẩm B",
      category: "Loại 2",
      price: 600000,
      unit: "cái",
    },
    // ...
  ];

  // Dialog states
  const [viewDialog, setViewDialog] = useState({
    open: false,
    purchas_order: null as PurchaseOrder | null,
  });
  /* const [editDialog, setEditDialog] = useState({
    open: false,
    purchas_order: null as PurchaseOrder | null,
  }); */
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    purchas_order: null as PurchaseOrder | null,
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
  const handleView = (purchas_order: PurchaseOrder) => {
    setViewDialog({ open: true, purchas_order });
  };

  /* const handleEdit = (purchas_order: PurchaseOrder) => {
    setEditDialog({ open: true, purchas_order });
  }; */

  const handleDelete = (purchas_order: PurchaseOrder) => {
    setDeleteDialog({ open: true, purchas_order });
  };

  const handleAdd = () => {
    setAddDialog({ open: true });
  };

  const handleFilter = () => {
    setFilterDialog({ open: true });
  };

  // Dialog actions
  const handleSaveEdit = (updatedPurchaseOrder: PurchaseOrder) => {
    setPurchaseOrders((prev) =>
      prev.map((s) =>
        s.po_id === updatedPurchaseOrder.po_id ? updatedPurchaseOrder : s
      )
    );
    console.log("Đã cập nhật:", updatedPurchaseOrder);
  };

  const handleConfirmDelete = (purchas_order: PurchaseOrder) => {
    setPurchaseOrders((prev) =>
      prev.filter((s) => s.po_id !== purchas_order.po_id)
    );
    console.log("Đã xóa:", purchas_order.po_id);
  };

  const handleAddNew = (newPurchaseOrder: Omit<PurchaseOrder, "po_id">) => {
    const maxId = Math.max(...purchas_orders.map((s) => s.po_id), 0);
    // Gán po_detail_id và po_id cho từng detail
    const details = newPurchaseOrder.details.map((item, idx) => ({
      ...item,
      po_detail_id: idx + 1,
      po_id: maxId + 1,
    }));
    const total_amount = details.reduce(
      (sum, d) => sum + d.quantity * d.unit_price,
      0
    );
    const purchas_order: PurchaseOrder = {
      ...newPurchaseOrder,
      po_id: maxId + 1,
      total_amount,
      details,
    };
    setPurchaseOrders((prev) => [...prev, purchas_order]);
    console.log("Đã thêm:", purchas_order);
  };

  const handleApplyFilter = (filters: any) => {
    console.log("Áp dụng bộ lọc:", filters);
    // Implement filter logic here
  };

  const handleUpdateStatus = (po_id: number, newStatus: number) => {
    setPurchaseOrders((prev) =>
      prev.map((order) =>
        order.po_id === po_id ? { ...order, status: newStatus } : order
      )
    );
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
          borderBottom: "1px polid #ddd",
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Đơn mua hàng</h2>
          <p
            style={{
              marginBottom: "1rem",
              fontSize: "0.875rem",
              color: "gray",
            }}
          >
            Quản lý danh sách đơn mua hàng trong hệ thống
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
      <PurchaseOrdersGrid
        purchas_orders={purchas_orders}
        suppliers={suppliers}
        orderStatusList={orderStatusList}
        onAdd={handleAdd}
        onView={handleView}
        onDelete={handleDelete}
        onFilter={handleFilter}
        onUpdateStatus={handleUpdateStatus} // thêm dòng này
      />

      {/* Dialogs */}
      <ViewPurchaseOrderDialog
        open={viewDialog.open}
        purchas_order={viewDialog.purchas_order}
        suppliers={suppliers}
        products={products}
        orderStatusList={orderStatusList}
        onClose={() => setViewDialog({ open: false, purchas_order: null })}
      />

      {/* <EditPurchaseOrderDialog
        open={editDialog.open}
        purchas_order={editDialog.purchas_order}
        suppliers={suppliers}
        orderStatusList={orderStatusList}
        onSave={handleSaveEdit}
        onClose={() => setEditDialog({ open: false, purchas_order: null })}
      /> */}

      <DeletePurchaseOrderDialog
        open={deleteDialog.open}
        purchas_order={deleteDialog.purchas_order}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteDialog({ open: false, purchas_order: null })}
      />

      <AddPurchaseOrderDialog
        open={addDialog.open}
        suppliers={suppliers}
        products={products}
        orderStatusList={orderStatusList}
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
