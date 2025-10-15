import { useRef, useState, useEffect } from "react";
import { Product, Warehouse } from "../../types";

interface Props {
  open: boolean;
  onClose: () => void;
  products: Product[];
  warehouses: Warehouse[];
  onAdjust: (data: {
    product_id: number;
    warehouse_id: number;
    quantity: number;
    note: string;
  }) => void;
}

export default function InventoryAdjustDialog({
  open,
  onClose,
  products,
  warehouses,
  onAdjust,
}: Props) {
  const dialogRef = useRef<any>(null);
  const adjustBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const [form, setForm] = useState({
    product_id: products[0]?.product_id ?? 0,
    warehouse_id: warehouses[0]?.warehouse_id ?? 0,
    quantity: 0,
    note: "",
  });

  useEffect(() => {
    if (dialogRef.current) dialogRef.current.open = open;
    if (open) {
      setForm({
        product_id: products[0]?.product_id ?? 0,
        warehouse_id: warehouses[0]?.warehouse_id ?? 0,
        quantity: 0,
        note: "",
      });
    }
  }, [open, products, warehouses]);

  // Sự kiện chọn sản phẩm
  const productSelectRef = useRef<any>(null);
  useEffect(() => {
    const select = productSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      setForm((prev) => ({
        ...prev,
        product_id: Number(e.detail.selectedOption.value),
      }));
    };
    select.addEventListener("ui5-change", handler);
    return () => select.removeEventListener("ui5-change", handler);
  }, [products]);

  // Sự kiện chọn kho
  const warehouseSelectRef = useRef<any>(null);
  useEffect(() => {
    const select = warehouseSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      setForm((prev) => ({
        ...prev,
        warehouse_id: Number(e.detail.selectedOption.value),
      }));
    };
    select.addEventListener("ui5-change", handler);
    return () => select.removeEventListener("ui5-change", handler);
  }, [warehouses]);

  // Số lượng
  const quantityInputRef = useRef<any>(null);
  useEffect(() => {
    const input = quantityInputRef.current;
    if (!input) return;
    const handler = (e: any) => {
      setForm((prev) => ({
        ...prev,
        quantity: Number(e.target.value),
      }));
    };
    input.addEventListener("ui5-input", handler);
    return () => input.removeEventListener("ui5-input", handler);
  }, []);

  // Ghi chú
  const noteInputRef = useRef<any>(null);
  useEffect(() => {
    const input = noteInputRef.current;
    if (!input) return;
    const handler = (e: any) => {
      setForm((prev) => ({
        ...prev,
        note: e.target.value,
      }));
    };
    input.addEventListener("ui5-input", handler);
    return () => input.removeEventListener("ui5-input", handler);
  }, []);

  // Nút điều chỉnh
  useEffect(() => {
    const btn = adjustBtnRef.current;
    if (!btn) return;
    const handler = () => {
      onAdjust(form);
    };
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [form, onAdjust]);

  // Nút hủy
  useEffect(() => {
    const btn = cancelBtnRef.current;
    if (!btn) return;
    btn.addEventListener("click", onClose);
    return () => btn.removeEventListener("click", onClose);
  }, [onClose]);

  return (
    <ui5-dialog ref={dialogRef} header-text="Điều chỉnh tồn kho">
      <div className="form">
        <div className="form-row">
          <ui5-label class="form-label" required>
            Sản phẩm
          </ui5-label>
          <ui5-select ref={productSelectRef} value={String(form.product_id)}>
            {products.map((p) => (
              <ui5-option key={p.product_id} value={String(p.product_id)}>
                {p.name}
              </ui5-option>
            ))}
          </ui5-select>
        </div>
        <div className="form-row">
          <ui5-label class="form-label" required>
            Kho
          </ui5-label>
          <ui5-select
            ref={warehouseSelectRef}
            value={String(form.warehouse_id)}
          >
            {warehouses.map((w) => (
              <ui5-option key={w.warehouse_id} value={String(w.warehouse_id)}>
                {w.name}
              </ui5-option>
            ))}
          </ui5-select>
        </div>
        <div className="form-row">
          <ui5-label class="form-label" required>
            Số lượng điều chỉnh
          </ui5-label>
          <ui5-input
            ref={quantityInputRef}
            type="Number"
            value={String(form.quantity)}
          />
        </div>
        <div className="form-row">
          <ui5-label class="form-label">Ghi chú</ui5-label>
          <ui5-input
            ref={noteInputRef}
            placeholder="Lý do điều chỉnh"
            value={form.note}
          />
        </div>
      </div>
      <div slot="footer" className="dialog-footer">
        <ui5-button ref={cancelBtnRef} design="Default">
          Hủy
        </ui5-button>
        <ui5-button ref={adjustBtnRef} design="Emphasized">
          Điều chỉnh
        </ui5-button>
      </div>
    </ui5-dialog>
  );
}
