import { useEffect, useRef, useState } from "react";
import "@ui5/webcomponents/dist/Button.js";
import "@ui5/webcomponents-icons/dist/download.js";
import "@ui5/webcomponents-icons/dist/upload.js";
import { SaleOrdersGrid } from "./grid";
import {
  ViewSaleOrderDialog,
  EditSaleOrderDialog,
  DeleteSaleOrderDialog,
  AddSaleOrderDialog,
} from "./dialog";
import {
  SaleOrder,
  SaleOrderDetail,
  Customer,
  OrderStatus,
  Product,
} from "../../types";
import { ExportDialog } from "./export";
import { FilterDialog } from "./filter";
import { ImportDialog } from "./import";

export const SaleOrders = () => {
  const orderStatusList: OrderStatus[] = [
    { status_id: 0, status_name: "Chờ xử lý" },
    { status_id: 1, status_name: "Đang xử lý" },
    { status_id: 2, status_name: "Hoàn thành" },
    { status_id: 3, status_name: "Đã hủy" },
  ];

  const [sale_orders, setSaleOrders] = useState<SaleOrder[]>([
    {
      so_id: 1,
      so_date: "2024-06-01",
      status: 1,
      total_amount: 1000000,
      customerId: 1,
      details: [
        {
          so_detail_id: 1,
          so_id: 1,
          product_id: 1,
          quantity: 2,
          unit_price: 200000,
        },
        {
          so_detail_id: 2,
          so_id: 1,
          product_id: 2,
          quantity: 1,
          unit_price: 600000,
        },
      ],
    },
    {
      so_id: 2,
      so_date: "02-06-2024",
      status: 0,
      total_amount: 1000000,
      customerId: 2,
      details: [
        {
          so_detail_id: 1,
          so_id: 1,
          product_id: 1,
          quantity: 2,
          unit_price: 200000,
        },
        {
          so_detail_id: 2,
          so_id: 1,
          product_id: 2,
          quantity: 1,
          unit_price: 600000,
        },
      ],
    },
    {
      so_id: 3,
      so_date: "02-06-2024",
      status: 2,
      total_amount: 1000000,
      customerId: 2,
      details: [
        {
          so_detail_id: 1,
          so_id: 1,
          product_id: 1,
          quantity: 2,
          unit_price: 200000,
        },
        {
          so_detail_id: 2,
          so_id: 1,
          product_id: 2,
          quantity: 1,
          unit_price: 600000,
        },
      ],
    },
    {
      so_id: 4,
      so_date: "02-06-2024",
      status: 3,
      total_amount: 1000000,
      customerId: 1,
      details: [
        {
          so_detail_id: 1,
          so_id: 1,
          product_id: 1,
          quantity: 2,
          unit_price: 200000,
        },
        {
          so_detail_id: 2,
          so_id: 1,
          product_id: 2,
          quantity: 1,
          unit_price: 600000,
        },
      ],
    },
  ]);

  const customers: Customer[] = [
    {
      customerId: 1,
      name: "Nguyễn Văn A",
      phone: "0901234567",
      email: "a@gmail.com",
      address: "Hà Nội",
      status: true,
    },
    {
      customerId: 2,
      name: "Trần Thị B",
      phone: "0912345678",
      email: "b@gmail.com",
      address: "HCM",
      status: true,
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
    sale_order: null as SaleOrder | null,
  });
  /* const [editDialog, setEditDialog] = useState({
    open: false,
    sale_order: null as SaleOrder | null,
  }); */
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    sale_order: null as SaleOrder | null,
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
  const handleView = (sale_order: SaleOrder) => {
    setViewDialog({ open: true, sale_order });
  };

  /* const handleEdit = (sale_order: SaleOrder) => {
    setEditDialog({ open: true, sale_order });
  }; */

  const handleDelete = (sale_order: SaleOrder) => {
    setDeleteDialog({ open: true, sale_order });
  };

  const handleAdd = () => {
    setAddDialog({ open: true });
  };

  const handleFilter = () => {
    setFilterDialog({ open: true });
  };

  // Dialog actions
  const handleSaveEdit = (updatedSaleOrder: SaleOrder) => {
    setSaleOrders((prev) =>
      prev.map((s) =>
        s.so_id === updatedSaleOrder.so_id ? updatedSaleOrder : s
      )
    );
    console.log("Đã cập nhật:", updatedSaleOrder);
  };

  const handleConfirmDelete = (sale_order: SaleOrder) => {
    setSaleOrders((prev) => prev.filter((s) => s.so_id !== sale_order.so_id));
    console.log("Đã xóa:", sale_order.so_id);
  };

  const handleAddNew = (newSaleOrder: Omit<SaleOrder, "so_id">) => {
    const maxId = Math.max(...sale_orders.map((s) => s.so_id), 0);
    // Gán so_detail_id và so_id cho từng detail
    const details = newSaleOrder.details.map((item, idx) => ({
      ...item,
      so_detail_id: idx + 1,
      so_id: maxId + 1,
    }));
    const total_amount = details.reduce(
      (sum, d) => sum + d.quantity * d.unit_price,
      0
    );
    const sale_order: SaleOrder = {
      ...newSaleOrder,
      so_id: maxId + 1,
      total_amount,
      details,
    };
    setSaleOrders((prev) => [...prev, sale_order]);
    console.log("Đã thêm:", sale_order);
  };

  const handleApplyFilter = (filters: any) => {
    console.log("Áp dụng bộ lọc:", filters);
    // Implement filter logic here
  };

  const handleUpdateStatus = (so_id: number, newStatus: number) => {
    setSaleOrders((prev) =>
      prev.map((order) =>
        order.so_id === so_id ? { ...order, status: newStatus } : order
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
          borderBottom: "1px solid #ddd",
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Đơn bán hàng</h2>
          <p
            style={{
              marginBottom: "1rem",
              fontSize: "0.875rem",
              color: "gray",
            }}
          >
            Quản lý danh sách đơn bán hàng trong hệ thống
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
      <SaleOrdersGrid
        sale_orders={sale_orders}
        customers={customers}
        orderStatusList={orderStatusList}
        onAdd={handleAdd}
        onView={handleView}
        onDelete={handleDelete}
        onFilter={handleFilter}
        onUpdateStatus={handleUpdateStatus} // thêm dòng này
      />

      {/* Dialogs */}
      <ViewSaleOrderDialog
        open={viewDialog.open}
        sale_order={viewDialog.sale_order}
        customers={customers}
        products={products}
        orderStatusList={orderStatusList}
        onClose={() => setViewDialog({ open: false, sale_order: null })}
      />

      {/* <EditSaleOrderDialog
        open={editDialog.open}
        sale_order={editDialog.sale_order}
        customers={customers}
        orderStatusList={orderStatusList}
        onSave={handleSaveEdit}
        onClose={() => setEditDialog({ open: false, sale_order: null })}
      /> */}

      <DeleteSaleOrderDialog
        open={deleteDialog.open}
        sale_order={deleteDialog.sale_order}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteDialog({ open: false, sale_order: null })}
      />

      <AddSaleOrderDialog
        open={addDialog.open}
        customers={customers}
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
