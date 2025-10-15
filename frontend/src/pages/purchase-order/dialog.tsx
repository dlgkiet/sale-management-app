import { useEffect, useRef, useState } from "react";
import "@ui5/webcomponents/dist/Dialog.js";
import "@ui5/webcomponents/dist/Button.js";
import "@ui5/webcomponents/dist/Input.js";
import "@ui5/webcomponents/dist/TextArea.js";
import "@ui5/webcomponents/dist/Label.js";
import "@ui5/webcomponents/dist/CheckBox.js";
import "@ui5/webcomponents/dist/Select.js";
import "@ui5/webcomponents/dist/Option.js";
import "@ui5/webcomponents/dist/MessageStrip.js";
import "@ui5/webcomponents/dist/DatePicker.js";
import "@ui5/webcomponents-icons/dist/upload.js";
import "@ui5/webcomponents-icons/dist/download.js";
import "@ui5/webcomponents-icons/dist/filter.js";
import "@ui5/webcomponents-icons/dist/delete.js";
import "@ui5/webcomponents-icons/dist/add.js";
import {
  PurchaseOrder,
  PurchaseOrderDetail,
  Supplier,
  OrderStatus,
  Product,
  DialogProps,
} from "../../types";

interface ViewPurchaseOrderDialogProps extends DialogProps {
  purchas_order: PurchaseOrder | null;
  suppliers: Supplier[]; // ✅ nhận thêm suppliers
  orderStatusList: OrderStatus[]; // ✅ nhận thêm danh sách trạng thái
}

const statusClassMap: Record<number, { text: string; className: string }> = {
  0: { text: "Chờ xử lý", className: "pending" },
  1: { text: "Đang xử lý", className: "processing" },
  2: { text: "Hoàn thành", className: "completed" },
  3: { text: "Đã hủy", className: "cancelled" },
};

export const ViewPurchaseOrderDialog = ({
  open,
  onClose,
  purchas_order,
  suppliers,
  orderStatusList,
  products, // <-- truyền thêm prop này
}: ViewPurchaseOrderDialogProps & { products: Product[] }) => {
  const dialogRef = useRef<any>(null);
  const closeBtnRef = useRef<any>(null);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);

  const formatDate = (value: string) =>
    new Date(value).toLocaleDateString("vi-VN");

  useEffect(() => {
    if (dialogRef.current) dialogRef.current.open = open;
  }, [open]);

  useEffect(() => {
    if (!closeBtnRef.current) return;
    const handler = () => onClose();
    closeBtnRef.current.addEventListener("click", handler);
    return () => {
      if (closeBtnRef.current) {
        closeBtnRef.current.removeEventListener("click", handler);
      }
    };
  }, [onClose]);

  if (!purchas_order) return null;

  // lookup supplier
  const supplier = suppliers.find(
    (c) => c.supplier_id === purchas_order.supplier_id
  );
  // lookup status
  const status = orderStatusList.find((s) => s.status_id === purchas_order.status);

  return (
    <ui5-dialog
      ref={dialogRef}
      header-text={`Chi tiết đơn hàng PO${purchas_order.po_id}`}
    >
      <div
        style={{
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        {/* Thông tin chung */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.5rem",
          }}
        >
          <div>
            <ui5-label>Mã đơn hàng:</ui5-label>
            <div>PO{purchas_order.po_id}</div>
          </div>
          <div>
            <ui5-label>Ngày tạo:</ui5-label>
            <div>{formatDate(purchas_order.po_date)}</div>
          </div>
          <div>
            <ui5-label>Nhà cung cấp:</ui5-label>
            <div>{supplier?.name ?? `ID: ${purchas_order.supplier_id}`}</div>
          </div>
          <div>
            <ui5-label>Trạng thái:</ui5-label>
            <span
              className={`badge ${
                statusClassMap[purchas_order.status]?.className ?? ""
              }`}
            >
              {statusClassMap[purchas_order.status]?.text ?? "Không rõ"}
            </span>
          </div>
        </div>

        {/* Danh sách sản phẩm */}
        <div>
          <ui5-label>Sản phẩm:</ui5-label>
          <div>
            {purchas_order.details.map((item) => {
              const product = products.find(
                (p) => p.product_id === item.product_id
              );
              return (
                <div key={item.po_detail_id}>
                  <div style={{ fontWeight: "bold" }}>
                    {product ? product.name : `ID: ${item.product_id}`}
                  </div>
                  <div>
                    {item.quantity} x {formatCurrency(item.unit_price)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tổng tiền */}
        <div
          style={{
            borderTop: "1px polid #ddd",
            paddingTop: "0.5rem",
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "bold",
            fontSize: "1.1rem",
          }}
        >
          <span>Tổng tiền:</span>
          <span>{formatCurrency(purchas_order.total_amount)}</span>
        </div>
      </div>

      <div slot="footer" style={{ textAlign: "right" }}>
        <ui5-button ref={closeBtnRef} design="Emphasized">
          Đóng
        </ui5-button>
      </div>
    </ui5-dialog>
  );
};

// Sửa EditPurchaseOrderDialog
interface EditPurchaseOrderDialogProps extends DialogProps {
  purchas_order: PurchaseOrder | null;
  suppliers: Supplier[];
  orderStatusList: OrderStatus[];
  onSave: (purchas_order: PurchaseOrder) => void;
}

export const EditPurchaseOrderDialog = ({
  open,
  onClose,
  purchas_order,
  suppliers,
  orderStatusList,
  onSave,
}: EditPurchaseOrderDialogProps) => {
  const dialogRef = useRef<any>(null);
  const saveBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const supplierSelectRef = useRef<any>(null);
  const statusSelectRef = useRef<any>(null);
  const totalAmountInputRef = useRef<any>(null);
  const poDateInputRef = useRef<any>(null);

  const [formData, setFormData] = useState<PurchaseOrder>({
    po_id: 0,
    po_date: "",
    status: 0,
    total_amount: 0,
    supplier_id: 0,
    details: [],
  });

  useEffect(() => {
    if (purchas_order && open) {
      setFormData({ ...purchas_order });
    }
  }, [purchas_order, open]);

  useEffect(() => {
    if (dialogRef.current) dialogRef.current.open = open;
  }, [open]);

  // Select nhà cung cấp
  useEffect(() => {
    const select = supplierSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      const id = parseInt(e.detail.selectedOption.value, 10);
      setFormData((prev) => ({ ...prev, supplier_id: id }));
    };
    select.addEventListener("ui5-change", handler);
    return () => select.removeEventListener("ui5-change", handler);
  }, []);

  // Select trạng thái
  useEffect(() => {
    const select = statusSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      const id = parseInt(e.detail.selectedOption.value, 10);
      setFormData((prev) => ({ ...prev, status: id }));
    };
    select.addEventListener("ui5-change", handler);
    return () => select.removeEventListener("ui5-change", handler);
  }, []);

  // Date picker
  useEffect(() => {
    const dp = poDateInputRef.current;
    if (!dp) return;
    const handler = (e: any) => {
      setFormData((prev) => ({
        ...prev,
        po_date: e.target.value, // lấy value từ date-picker
      }));
    };
    dp.addEventListener("change", handler);
    return () => dp.removeEventListener("change", handler);
  }, []);

  // Tổng tiền
  useEffect(() => {
    const input = totalAmountInputRef.current;
    if (!input) return;
    const handler = (e: any) => {
      setFormData((prev) => ({
        ...prev,
        total_amount: Number(e.target.value),
      }));
    };
    input.addEventListener("ui5-input", handler);
    return () => input.removeEventListener("ui5-input", handler);
  }, []);

  // Save
  useEffect(() => {
    const btn = saveBtnRef.current;
    if (!btn) return;
    const handler = () => {
      onSave(formData);
      onClose();
    };
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [formData, onSave, onClose]);

  // Cancel
  useEffect(() => {
    const btn = cancelBtnRef.current;
    if (!btn) return;
    btn.addEventListener("click", onClose);
    return () => btn.removeEventListener("click", onClose);
  }, [onClose]);

  if (!purchas_order) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Chỉnh sửa đơn mua hàng">
      <div className="form">
        <div className="form-row">
          <ui5-label>Mã đơn hàng:</ui5-label>
          <div>{formData.po_id}</div>
          <div className="form-row">
            <ui5-label>Ngày đặt:</ui5-label>
            <ui5-date-picker ref={poDateInputRef} value={formData.po_date} />
          </div>
        </div>
        <div className="form-row">
          <ui5-label>Nhà cung cấp:</ui5-label>
          <ui5-select
            ref={supplierSelectRef}
            value={String(formData.supplier_id)}
          >
            {suppliers.map((c) => (
              <ui5-option key={c.supplier_id} value={String(c.supplier_id)}>
                {c.name}
              </ui5-option>
            ))}
          </ui5-select>
        </div>
        <div className="form-row">
          <ui5-label>Tổng tiền:</ui5-label>
          <ui5-input
            ref={totalAmountInputRef}
            type="Number"
            value={formData.total_amount.toString()}
          />
        </div>
        <div className="form-row">
          <ui5-label>Trạng thái:</ui5-label>
          <ui5-select ref={statusSelectRef} value={String(formData.status)}>
            {orderStatusList.map((s) => (
              <ui5-option key={s.status_id} value={String(s.status_id)}>
                {s.status_name}
              </ui5-option>
            ))}
          </ui5-select>
        </div>
      </div>
      <div slot="footer" className="dialog-footer">
        <ui5-button ref={cancelBtnRef} design="Default">
          Hủy
        </ui5-button>
        <ui5-button ref={saveBtnRef} design="Emphasized">
          Lưu
        </ui5-button>
      </div>
    </ui5-dialog>
  );
};

// Dialog Xóa đơn mua hàng
interface DeletePurchaseOrderDialogProps extends DialogProps {
  purchas_order: PurchaseOrder | null;
  onConfirm: (purchas_order: PurchaseOrder) => void;
}

export const DeletePurchaseOrderDialog = ({
  open,
  onClose,
  purchas_order,
  onConfirm,
}: DeletePurchaseOrderDialogProps) => {
  const dialogRef = useRef<any>(null);
  const deleteBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.open = open;
  }, [open]);

  useEffect(() => {
    const deleteBtn = deleteBtnRef.current;
    if (!deleteBtn) return;

    const handler = () => {
      if (purchas_order) {
        onConfirm(purchas_order);
        onClose();
      }
    };
    deleteBtn.addEventListener("click", handler);
    return () => deleteBtn.removeEventListener("click", handler);
  }, [purchas_order, onConfirm, onClose]);

  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
  }, [onClose]);

  if (!purchas_order) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Xác nhận xóa đơn hàng">
      <div className="form">
        <ui5-message-strip design="Critical" hide-close-button>
          Bạn có chắc chắn muốn xóa đơn hàng này không?
        </ui5-message-strip>

        <div>
          <strong>{purchas_order.po_id}</strong>
          <br />
          <small>Ngày đặt: {purchas_order.po_date}</small>
          <br />
          <small>Tổng tiền: {purchas_order.total_amount}</small>
        </div>
      </div>

      <div slot="footer" className="dialog-footer">
        <ui5-button ref={cancelBtnRef} design="Default">
          Hủy
        </ui5-button>
        <ui5-button ref={deleteBtnRef} design="Negative" icon="delete">
          Xóa
        </ui5-button>
      </div>
    </ui5-dialog>
  );
};

//  Dialog Thêm đơn mua hàng
interface AddPurchaseOrderDialogProps extends DialogProps {
  suppliers: Supplier[];
  products: Product[];
  orderStatusList: OrderStatus[];
  onAdd: (purchas_order: Omit<PurchaseOrder, "po_id">) => void; // Sửa lại ở đây
}

interface OrderItem {
  product_id: number;
  quantity: number;
  unit_price: number;
}

export const AddPurchaseOrderDialog = ({
  open,
  onClose,
  onAdd,
  suppliers,
  products,
  orderStatusList,
}: AddPurchaseOrderDialogProps) => {
  const dialogRef = useRef<any>(null);
  const addBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const productAddBtnRef = useRef<any>(null);
  const supplierSelectRef = useRef<any>(null);
  const poDateInputRef = useRef<any>(null);

  const [formData, setFormData] = useState({
    po_date: new Date().toISOString().split("T")[0], // mặc định ngày hiện tại
    status: orderStatusList[0]?.status_id ?? 0,
    total_amount: 0,
    supplier_id: suppliers[0]?.supplier_id ?? 0,
  });

  const [items, setItems] = useState<OrderItem[]>([]);

  const productRefs = useRef<any[]>([]);
  const quantityRefs = useRef<any[]>([]);
  const removeBtnRefs = useRef<any[]>([]);

  // mở dialog reset data
  useEffect(() => {
    if (dialogRef.current) dialogRef.current.open = open;
    if (open) {
      setFormData({
        po_date: new Date().toISOString().split("T")[0],
        status: orderStatusList[0]?.status_id ?? 0,
        total_amount: 0,
        supplier_id: suppliers[0]?.supplier_id ?? 0,
      });
      setItems([]);
    }
  }, [open, suppliers, orderStatusList]);

  // thêm sản phẩm
  useEffect(() => {
    const btn = productAddBtnRef.current;
    if (!btn) return;
    const handler = () => {
      if (products.length > 0) {
        const firstProduct = products[0];
        setItems((prev) => [
          ...prev,
          {
            product_id: firstProduct.product_id,
            quantity: 1,
            unit_price: firstProduct.price,
          },
        ]);
      }
    };
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [products]);

  // tính tổng tiền
  useEffect(() => {
    const total = items.reduce((sum, i) => sum + i.quantity * i.unit_price, 0);
    setFormData((prev) => ({ ...prev, total_amount: total }));
  }, [items]);

  // thêm đơn
  useEffect(() => {
    const btn = addBtnRef.current;
    if (!btn) return;
    const handler = () => {
      if (formData.supplier_id && items.length > 0) {
        onAdd({ ...formData, details: items } as any);
        onClose();
      }
    };
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [formData, items, onAdd, onClose]);

  // hủy
  useEffect(() => {
    const btn = cancelBtnRef.current;
    if (!btn) return;
    btn.addEventListener("click", onClose);
    return () => btn.removeEventListener("click", onClose);
  }, [onClose]);

  // format tiền
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);

  useEffect(() => {
    const dp = poDateInputRef.current;
    if (!dp) return;
    const handler = (e: any) => {
      setFormData((prev) => ({
        ...prev,
        po_date: e.target.value, // lấy value từ date-picker
      }));
    };
    dp.addEventListener("change", handler);
    return () => dp.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const select = supplierSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      const id = parseInt(e.detail.selectedOption.value, 10);
      setFormData((prev) => ({ ...prev, supplier_id: id }));
    };
    select.addEventListener("ui5-change", handler);
    return () => select.removeEventListener("ui5-change", handler);
  }, [suppliers]);

  useEffect(() => {
    items.forEach((item, idx) => {
      // Chọn sản phẩm
      const prodSelect = productRefs.current[idx];
      if (prodSelect) {
        const handler = (e: any) => {
          const pid = Number(e.detail.selectedOption.value);
          const prod = products.find((p) => p.product_id === pid);
          setItems((prev) =>
            prev.map((d, i) =>
              i === idx
                ? { ...d, product_id: pid, unit_price: prod ? prod.price : 0 }
                : d
            )
          );
        };
        prodSelect.addEventListener("ui5-change", handler);
        return () => prodSelect.removeEventListener("ui5-change", handler);
      }
    });
  }, [items, products]);

  useEffect(() => {
    items.forEach((item, idx) => {
      // Số lượng
      const qtyInput = quantityRefs.current[idx];
      if (qtyInput) {
        const handler = (e: any) => {
          setItems((prev) =>
            prev.map((d, i) =>
              i === idx
                ? { ...d, quantity: Math.max(1, Number(e.target.value)) }
                : d
            )
          );
        };
        qtyInput.addEventListener("ui5-input", handler);
        return () => qtyInput.removeEventListener("ui5-input", handler);
      }
    });
  }, [items]);

  useEffect(() => {
    items.forEach((item, idx) => {
      // Xóa sản phẩm
      const btn = removeBtnRefs.current[idx];
      if (btn) {
        const handler = () => {
          setItems((prev) => prev.filter((_, i) => i !== idx));
        };
        btn.addEventListener("click", handler);
        return () => btn.removeEventListener("click", handler);
      }
    });
  }, [items]);

  return (
    <ui5-dialog ref={dialogRef} header-text="Thêm đơn mua hàng mới">
      <div className="form">
        {/* ngày tạo */}
        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Ngày tạo
          </ui5-label>
          <ui5-date-picker value={formData.po_date} ref={poDateInputRef} />
        </div>

        {/* nhà cung cấp */}
        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Nhà cung cấp
          </ui5-label>
          <ui5-select
            ref={supplierSelectRef}
            value={String(formData.supplier_id)}
          >
            {suppliers.map((c) => (
              <ui5-option key={c.supplier_id} value={String(c.supplier_id)}>
                {c.name}
              </ui5-option>
            ))}
          </ui5-select>
        </div>

        {/* danh sách sản phẩm */}
        <div className="form-row" style={{ alignItems: "center" }}>
          <ui5-label class="form-label" show-colon>
            Danh sách sản phẩm
          </ui5-label>
          <ui5-button ref={productAddBtnRef} icon="add">
            Thêm sản phẩm
          </ui5-button>
        </div>

        {items.map((item, index) => (
          <div
            key={index}
            className="form-row"
            style={{ gap: "0.5rem", alignItems: "center" }}
          >
            <ui5-select
              ref={((el: any) => (productRefs.current[index] = el)) as any}
              value={String(item.product_id)}
            >
              {products.map((p) => (
                <ui5-option key={p.product_id} value={String(p.product_id)}>
                  {p.name}
                </ui5-option>
              ))}
            </ui5-select>
            <ui5-input
              ref={((el: any) => (quantityRefs.current[index] = el)) as any}
              type="Number"
              value={String(item.quantity)}
            />
            <ui5-input readonly value={formatCurrency(item.unit_price)} />
            {items.length > 1 && (
              <ui5-button
                ref={((el: any) => (removeBtnRefs.current[index] = el)) as any}
                icon="delete"
                design="Negative"
              />
            )}
          </div>
        ))}

        <small style={{ color: "gray" }}>* Các trường bắt buộc</small>
        <hr />
        <div
          style={{
            textAlign: "right",
            fontWeight: "bold",
            marginTop: "0.5rem",
          }}
        >
          Tổng tiền: {formatCurrency(formData.total_amount)}
        </div>
      </div>

      <div slot="footer" className="dialog-footer">
        <ui5-button ref={cancelBtnRef} design="Default">
          Hủy
        </ui5-button>
        <ui5-button ref={addBtnRef} design="Emphasized">
          Thêm
        </ui5-button>
      </div>
    </ui5-dialog>
  );
};
