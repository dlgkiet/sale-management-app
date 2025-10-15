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
import "@ui5/webcomponents-icons/dist/upload.js";
import "@ui5/webcomponents-icons/dist/download.js";
import "@ui5/webcomponents-icons/dist/filter.js";
import "@ui5/webcomponents-icons/dist/delete.js";
import { DialogProps, Product } from "../../types";

// Dialog Xem sản phẩm
interface ViewDialogProps extends DialogProps {
  product: Product | null;
}

export const ViewProductDialog = ({
  open,
  onClose,
  product,
}: ViewDialogProps) => {
  const dialogRef = useRef<any>(null);
  const closeBtnRef = useRef<any>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.open = open;
  }, [open]);

  useEffect(() => {
    const btn = closeBtnRef.current;
    if (!btn) return;

    const handler = () => onClose();
    btn.addEventListener("click", handler);
    return () => btn.removeEventListener("click", handler);
  }, [onClose]);

  if (!product) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Thông tin sản phẩm">
      <div className="form">
        <div className="form-row">
          <ui5-label class="form-label">Tên sản phẩm:</ui5-label>
          <div>{product.name}</div>
        </div>

        <div className="form-row">
          <ui5-label class="form-label">Danh mục:</ui5-label>
          <div>{product.category}</div>
        </div>

        <div className="form-row">
          <ui5-label class="form-label">Đơn giá</ui5-label>
          <div>{product.price}</div>
        </div>

        <div className="form-row">
          <ui5-label class="form-label">Đơn vị tính:</ui5-label>
          <div>{product.unit}</div>
        </div>
      </div>

      <div slot="footer" className="dialog-footer">
        <ui5-button ref={closeBtnRef} design="Emphasized">
          Đóng
        </ui5-button>
      </div>
    </ui5-dialog>
  );
};

// Dialog Sửa sản phẩm
interface EditDialogProps extends DialogProps {
  product: Product | null;
  onSave: (product: Product) => void;
}

export const EditProductDialog = ({
  open,
  onClose,
  product,
  onSave,
}: EditDialogProps) => {
  const dialogRef = useRef<any>(null);
  const saveBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const nameInputRef = useRef<any>(null);
  const categoryInputRef = useRef<any>(null);
  const priceInputRef = useRef<any>(null);
  const unitInputRef = useRef<any>(null);

  const [formData, setFormData] = useState<Product>({
    product_id: 0,
    name: "",
    category: "",
    price: 0,
    unit: "",
  });

  // Reset form data when product changes
  useEffect(() => {
    if (product && open) {
      const newFormData = { ...product };
      setFormData(newFormData);

      // Sync với UI5 components ngay lập tức
      if (nameInputRef.current) {
        nameInputRef.current.value = newFormData.name;
      }
      if (categoryInputRef.current) {
        categoryInputRef.current.value = newFormData.category;
      }
      if (priceInputRef.current) {
        priceInputRef.current.value = newFormData.price;
      }
      if (unitInputRef.current) {
        unitInputRef.current.value = newFormData.unit;
      }
    }
  }, [product, open]);

  // Handle dialog open/close
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.open = open;
  }, [open]);

  // Name input handler
  useEffect(() => {
    const nameInput = nameInputRef.current;
    if (!nameInput) return;

    const handler = (e: any) => {
      const newValue = e.target.value;
      setFormData((prev) => ({ ...prev, name: newValue }));
    };

    nameInput.addEventListener("ui5-input", handler);
    return () => nameInput.removeEventListener("ui5-input", handler);
  }, []);

  // Category input handler
  useEffect(() => {
    const categoryInput = categoryInputRef.current;
    if (!categoryInput) return;

    const handler = (e: any) => {
      const newValue = e.target.value;
      setFormData((prev) => ({ ...prev, category: newValue }));
    };

    categoryInput.addEventListener("ui5-input", handler);
    return () => categoryInput.removeEventListener("ui5-input", handler);
  }, []);

  // Price input handler
  useEffect(() => {
    const priceInput = priceInputRef.current;
    if (!priceInput) return;

    const handler = (e: any) => {
      const newValue = e.target.value;
      setFormData((prev) => ({ ...prev, price: newValue }));
    };

    priceInput.addEventListener("ui5-input", handler);
    return () => priceInput.removeEventListener("ui5-input", handler);
  }, []);

  // Unit input handler
  useEffect(() => {
    const unitInput = unitInputRef.current;
    if (!unitInput) return;

    const handler = (e: any) => {
      const newValue = e.target.value;
      setFormData((prev) => ({ ...prev, unit: newValue }));
    };

    unitInput.addEventListener("ui5-input", handler);
    return () => unitInput.removeEventListener("ui5-input", handler);
  }, []);

  // Save button handler
  useEffect(() => {
    const saveBtn = saveBtnRef.current;
    if (!saveBtn) return;

    const handler = () => {
      // Lấy giá trị mới nhất từ UI5 components để đảm bảo đồng bộ
      const currentFormData = {
        ...formData,
        name: nameInputRef.current?.value || formData.name,
        category: categoryInputRef.current?.value || formData.category,
        price: priceInputRef.current?.value || formData.price,
        unit: unitInputRef.current?.value || formData.unit,
      };

      onSave(currentFormData);
      onClose();
    };

    saveBtn.addEventListener("click", handler);
    return () => saveBtn.removeEventListener("click", handler);
  }, [formData, onSave, onClose]);

  // Cancel button handler
  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
  }, [onClose]);

  if (!product) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Chỉnh sửa sản phẩm">
      <div className="form">
        <div className="form-row">
          <ui5-label class="form-label">Tên sản phẩm:</ui5-label>
          <ui5-input ref={nameInputRef} placeholder="Nhập tên sản phẩm" />
        </div>
        <div className="form-row">
          <ui5-label class="form-label">Danh mục:</ui5-label>
          <ui5-input ref={categoryInputRef} placeholder="Nhập tên danh mục" />
        </div>
        <div className="form-row">
          <ui5-label class="form-label">Đơn giá</ui5-label>
          <ui5-input ref={priceInputRef} placeholder="Nhập đơn giá" />
        </div>
        <div className="form-row">
          <ui5-label class="form-label">Đơn vị tính:</ui5-label>
          <ui5-textarea ref={unitInputRef} placeholder="Nhập đơn vị tính" />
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

// Dialog Xóa sản phẩm
interface DeleteDialogProps extends DialogProps {
  product: Product | null;
  onConfirm: (product: Product) => void;
}

export const DeleteProductDialog = ({
  open,
  onClose,
  product,
  onConfirm,
}: DeleteDialogProps) => {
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
      if (product) {
        onConfirm(product);
        onClose();
      }
    };
    deleteBtn.addEventListener("click", handler);
    return () => deleteBtn.removeEventListener("click", handler);
  }, [product, onConfirm, onClose]);

  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
  }, [onClose]);

  if (!product) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Xác nhận xóa">
      <div className="form">
        <ui5-message-strip design="Critical" hide-close-button>
          Bạn có chắc chắn muốn xóa sản phẩm này không?
        </ui5-message-strip>

        <div>
          <strong>{product.name}</strong>
          <br />
          <small>Danh mục: {product.category}</small>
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

// Dialog Thêm sản phẩm
interface AddDialogProps extends DialogProps {
  onAdd: (product: Omit<Product, "product_id">) => void;
}

export const AddProductDialog = ({ open, onClose, onAdd }: AddDialogProps) => {
  const dialogRef = useRef<any>(null);
  const addBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const nameInputRef = useRef<any>(null);
  const categoryInputRef = useRef<any>(null);
  const priceInputRef = useRef<any>(null);
  const unitInputRef = useRef<any>(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: 0,
    unit: "",
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.open = open;
    if (open) {
      // Reset form when opening
      setFormData({ name: "", category: "", price: 0, unit: "" });
    }
  }, [open]);

  useEffect(() => {
    const addBtn = addBtnRef.current;
    if (!addBtn) return;

    const handler = () => {
      if (formData.name && formData.category && formData.price) {
        onAdd(formData);
        onClose();
      }
    };
    addBtn.addEventListener("click", handler);
    return () => addBtn.removeEventListener("click", handler);
  }, [formData, onAdd, onClose]);

  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
  }, [onClose]);

  // Handle input changes
  const handleInputChange = (field: keyof typeof formData, ref: any) => {
    const input = ref.current;
    if (!input) return;

    const handler = (e: any) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    input.addEventListener("ui5-input", handler);
    return () => input.removeEventListener("ui5-input", handler);
  };

  useEffect(() => handleInputChange("name", nameInputRef), []);
  useEffect(() => handleInputChange("category", categoryInputRef), []);
  useEffect(() => handleInputChange("price", priceInputRef), []);
  useEffect(() => handleInputChange("unit", unitInputRef), []);

  return (
    <ui5-dialog ref={dialogRef} header-text="Thêm sản phẩm mới">
      <div className="form">
        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Tên sản phẩm
          </ui5-label>
          <ui5-input
            ref={nameInputRef}
            value={formData.name}
            placeholder="Nhập tên sản phẩm"
            required
          />
        </div>

        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Danh mục
          </ui5-label>
          <ui5-input
            ref={categoryInputRef}
            value={formData.category}
            placeholder="Nhập tên danh mục"
            required
          />
        </div>

        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Price
          </ui5-label>
          <ui5-input
            ref={priceInputRef}
            value={formData.price.toString()}
            placeholder="Nhập đơn giá"
            required
          />
        </div>

        <div className="form-row">
          <ui5-label class="form-label" show-colon>
            Đơn vị tính
          </ui5-label>
          <ui5-textarea
            ref={unitInputRef}
            value={formData.unit}
            placeholder="Nhập đơn vị tính"
          />
        </div>

        <small style={{ color: "gray" }}>* Các trường bắt buộc</small>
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
