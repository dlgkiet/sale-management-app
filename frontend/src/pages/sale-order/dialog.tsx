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
  SaleOrder,
  SaleOrderDetail,
  Customer,
  OrderStatus,
  Product,
  DialogProps,
} from "../../types";

interface ViewSaleOrderDialogProps extends DialogProps {
  sale_order: SaleOrder | null;
  customers: Customer[]; // ✅ nhận thêm customers
  orderStatusList: OrderStatus[]; // ✅ nhận thêm danh sách trạng thái
}

const statusClassMap: Record<number, { text: string; className: string }> = {
  0: { text: "Chờ xử lý", className: "pending" },
  1: { text: "Đang xử lý", className: "processing" },
  2: { text: "Hoàn thành", className: "completed" },
  3: { text: "Đã hủy", className: "cancelled" },
};

export const ViewSaleOrderDialog = ({
  open,
  onClose,
  sale_order,
  customers,
  orderStatusList,
  products, // <-- truyền thêm prop này
}: ViewSaleOrderDialogProps & { products: Product[] }) => {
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

  if (!sale_order) return null;

  // lookup customer
  const customer = customers.find(
    (c) => c.customerId === sale_order.customerId
  );
  // lookup status
  const status = orderStatusList.find((s) => s.status_id === sale_order.status);

  return (
    <ui5-dialog
      ref={dialogRef}
      header-text={`Chi tiết đơn hàng SO${sale_order.so_id}`}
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
            <div>SO{sale_order.so_id}</div>
          </div>
          <div>
            <ui5-label>Ngày tạo:</ui5-label>
            <div>{formatDate(sale_order.so_date)}</div>
          </div>
          <div>
            <ui5-label>Khách hàng:</ui5-label>
            <div>{customer?.name ?? `ID: ${sale_order.customerId}`}</div>
          </div>
          <div>
            <ui5-label>Trạng thái:</ui5-label>
            <span
              className={`badge ${
                statusClassMap[sale_order.status]?.className ?? ""
              }`}
            >
              {statusClassMap[sale_order.status]?.text ?? "Không rõ"}
            </span>
          </div>
        </div>

        {/* Danh sách sản phẩm */}
        <div>
          <ui5-label>Sản phẩm:</ui5-label>
          <div>
            {sale_order.details.map((item) => {
              const product = products.find(
                (p) => p.product_id === item.product_id
              );
              return (
                <div key={item.so_detail_id}>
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
            borderTop: "1px solid #ddd",
            paddingTop: "0.5rem",
            display: "flex",
            justifyContent: "space-between",
            fontWeight: "bold",
            fontSize: "1.1rem",
          }}
        >
          <span>Tổng tiền:</span>
          <span>{formatCurrency(sale_order.total_amount)}</span>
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

// Sửa EditSaleOrderDialog
interface EditSaleOrderDialogProps extends DialogProps {
  sale_order: SaleOrder | null;
  customers: Customer[];
  orderStatusList: OrderStatus[];
  onSave: (sale_order: SaleOrder) => void;
}

export const EditSaleOrderDialog = ({
  open,
  onClose,
  sale_order,
  customers,
  orderStatusList,
  onSave,
}: EditSaleOrderDialogProps) => {
  const dialogRef = useRef<any>(null);
  const saveBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const customerSelectRef = useRef<any>(null);
  const statusSelectRef = useRef<any>(null);
  const totalAmountInputRef = useRef<any>(null);
  const soDateInputRef = useRef<any>(null);

  const [formData, setFormData] = useState<SaleOrder>({
    so_id: 0,
    so_date: "",
    status: 0,
    total_amount: 0,
    customerId: 0,
    details: [],
  });

  useEffect(() => {
    if (sale_order && open) {
      setFormData({ ...sale_order });
    }
  }, [sale_order, open]);

  useEffect(() => {
    if (dialogRef.current) dialogRef.current.open = open;
  }, [open]);

  // Select khách hàng
  useEffect(() => {
    const select = customerSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      const id = parseInt(e.detail.selectedOption.value, 10);
      setFormData((prev) => ({ ...prev, customerId: id }));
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
    const dp = soDateInputRef.current;
    if (!dp) return;
    const handler = (e: any) => {
      setFormData((prev) => ({
        ...prev,
        so_date: e.target.value, // lấy value từ date-picker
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

  if (!sale_order) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Chỉnh sửa đơn bán hàng">
      <div className="form">
        <div className="form-row">
          <ui5-label>Mã đơn hàng:</ui5-label>
          <div>{formData.so_id}</div>
          <div className="form-row">
            <ui5-label>Ngày đặt:</ui5-label>
            <ui5-date-picker ref={soDateInputRef} value={formData.so_date} />
          </div>
        </div>
        <div className="form-row">
          <ui5-label>Khách hàng:</ui5-label>
          <ui5-select
            ref={customerSelectRef}
            value={String(formData.customerId)}
          >
            {customers.map((c) => (
              <ui5-option key={c.customerId} value={String(c.customerId)}>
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

// Dialog Xóa đơn bán hàng
interface DeleteSaleOrderDialogProps extends DialogProps {
  sale_order: SaleOrder | null;
  onConfirm: (sale_order: SaleOrder) => void;
}

export const DeleteSaleOrderDialog = ({
  open,
  onClose,
  sale_order,
  onConfirm,
}: DeleteSaleOrderDialogProps) => {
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
      if (sale_order) {
        onConfirm(sale_order);
        onClose();
      }
    };
    deleteBtn.addEventListener("click", handler);
    return () => deleteBtn.removeEventListener("click", handler);
  }, [sale_order, onConfirm, onClose]);

  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
  }, [onClose]);

  if (!sale_order) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Xác nhận xóa đơn hàng">
      <div className="form">
        <ui5-message-strip design="Critical" hide-close-button>
          Bạn có chắc chắn muốn xóa đơn hàng này không?
        </ui5-message-strip>

        <div>
          <strong>{sale_order.so_id}</strong>
          <br />
          <small>Ngày đặt: {sale_order.so_date}</small>
          <br />
          <small>Tổng tiền: {sale_order.total_amount}</small>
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

//  Dialog Thêm đơn bán hàng
interface AddSaleOrderDialogProps extends DialogProps {
  customers: Customer[];
  products: Product[];
  orderStatusList: OrderStatus[];
  onAdd: (sale_order: Omit<SaleOrder, "so_id">) => void; // Sửa lại ở đây
}

interface OrderItem {
  product_id: number;
  quantity: number;
  unit_price: number;
}

export const AddSaleOrderDialog = ({
  open,
  onClose,
  onAdd,
  customers,
  products,
  orderStatusList,
}: AddSaleOrderDialogProps) => {
  const dialogRef = useRef<any>(null);
  const addBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const productAddBtnRef = useRef<any>(null);
  const customerSelectRef = useRef<any>(null);
  const soDateInputRef = useRef<any>(null);

  const [formData, setFormData] = useState({
    so_date: new Date().toISOString().split("T")[0], // mặc định ngày hiện tại
    status: orderStatusList[0]?.status_id ?? 0,
    total_amount: 0,
    customerId: customers[0]?.customerId ?? 0,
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
        so_date: new Date().toISOString().split("T")[0],
        status: orderStatusList[0]?.status_id ?? 0,
        total_amount: 0,
        customerId: customers[0]?.customerId ?? 0,
      });
      setItems([]);
    }
  }, [open, customers, orderStatusList]);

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
      if (formData.customerId && items.length > 0) {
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
    const dp = soDateInputRef.current;
    if (!dp) return;
    const handler = (e: any) => {
      setFormData((prev) => ({
        ...prev,
        so_date: e.target.value, // lấy value từ date-picker
      }));
    };
    dp.addEventListener("change", handler);
    return () => dp.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const select = customerSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      const id = parseInt(e.detail.selectedOption.value, 10);
      setFormData((prev) => ({ ...prev, customerId: id }));
    };
    select.addEventListener("ui5-change", handler);
    return () => select.removeEventListener("ui5-change", handler);
  }, [customers]);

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
    <ui5-dialog ref={dialogRef} header-text="Thêm đơn bán hàng mới">
      <div className="form">
        {/* ngày tạo */}
        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Ngày tạo
          </ui5-label>
          <ui5-date-picker value={formData.so_date} ref={soDateInputRef} />
        </div>

        {/* khách hàng */}
        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Khách hàng
          </ui5-label>
          <ui5-select
            ref={customerSelectRef}
            value={String(formData.customerId)}
          >
            {customers.map((c) => (
              <ui5-option key={c.customerId} value={String(c.customerId)}>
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
