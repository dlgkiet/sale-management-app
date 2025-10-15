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
import { DialogProps, Supplier } from "../../types";

// Dialog Xem nhà cung cấp
interface ViewDialogProps extends DialogProps {
  supplier: Supplier | null;
}

export const ViewSupplierDialog = ({
  open,
  onClose,
  supplier,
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

  if (!supplier) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Thông tin nhà cung cấp">
      <div className="form">
        <div className="form-row">
          <ui5-label class="form-label">Tên nhà cung cấp:</ui5-label>
          <div>{supplier.name}</div>
        </div>

        <div className="form-row">
          <ui5-label class="form-label">Số điện thoại:</ui5-label>
          <div>{supplier.phone}</div>
        </div>

        <div className="form-row">
          <ui5-label class="form-label">Email:</ui5-label>
          <div>{supplier.email}</div>
        </div>

        <div className="form-row">
          <ui5-label class="form-label">Địa chỉ:</ui5-label>
          <div>{supplier.address}</div>
        </div>

        <div className="form-row">
          <ui5-label class="form-label">Trạng thái:</ui5-label>
          <span
            className={`badge ${supplier.status === 1 ? "active" : "inactive"}`}
          >
            {supplier.status === 1 ? "Đang hoạt động" : "Ngừng hợp tác"}
          </span>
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

// Dialog Sửa nhà cung cấp
interface EditDialogProps extends DialogProps {
  supplier: Supplier | null;
  onSave: (supplier: Supplier) => void;
}

export const EditSupplierDialog = ({
  open,
  onClose,
  supplier,
  onSave,
}: EditDialogProps) => {
  const dialogRef = useRef<any>(null);
  const saveBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const nameInputRef = useRef<any>(null);
  const phoneInputRef = useRef<any>(null);
  const emailInputRef = useRef<any>(null);
  const addressInputRef = useRef<any>(null);
  const statusSelectRef = useRef<any>(null);

  const [formData, setFormData] = useState<Supplier>({
    supplier_id: 0,
    name: "",
    phone: "",
    email: "",
    address: "",
    status: 1,
  });

  // Reset form data when supplier changes
  useEffect(() => {
    if (supplier && open) {
      const newFormData = { ...supplier };
      setFormData(newFormData);

      // Sync với UI5 components ngay lập tức
      if (nameInputRef.current) {
        nameInputRef.current.value = newFormData.name;
      }
      if (phoneInputRef.current) {
        phoneInputRef.current.value = newFormData.phone;
      }
      if (emailInputRef.current) {
        emailInputRef.current.value = newFormData.email;
      }
      if (addressInputRef.current) {
        addressInputRef.current.value = newFormData.address;
      }
      if (statusSelectRef.current) {
        // Đối với select, cần set selected option
        const options = statusSelectRef.current.querySelectorAll("ui5-option");
        options.forEach((option: any) => {
          option.selected = option.value === String(newFormData.status);
        });
      }
    }
  }, [supplier, open]);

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

  // Phone input handler
  useEffect(() => {
    const phoneInput = phoneInputRef.current;
    if (!phoneInput) return;

    const handler = (e: any) => {
      const newValue = e.target.value;
      setFormData((prev) => ({ ...prev, phone: newValue }));
    };

    phoneInput.addEventListener("ui5-input", handler);
    return () => phoneInput.removeEventListener("ui5-input", handler);
  }, []);

  // Email input handler
  useEffect(() => {
    const emailInput = emailInputRef.current;
    if (!emailInput) return;

    const handler = (e: any) => {
      const newValue = e.target.value;
      setFormData((prev) => ({ ...prev, email: newValue }));
    };

    emailInput.addEventListener("ui5-input", handler);
    return () => emailInput.removeEventListener("ui5-input", handler);
  }, []);

  // Address input handler
  useEffect(() => {
    const addressInput = addressInputRef.current;
    if (!addressInput) return;

    const handler = (e: any) => {
      const newValue = e.target.value;
      setFormData((prev) => ({ ...prev, address: newValue }));
    };

    addressInput.addEventListener("ui5-input", handler);
    return () => addressInput.removeEventListener("ui5-input", handler);
  }, []);

  // Status select handler
  useEffect(() => {
    const statusSelect = statusSelectRef.current;
    if (!statusSelect) return;

    const handler = (e: any) => {
      // Thử nhiều cách để lấy giá trị
      let newValue: number = 1; // Default value
      if (e.detail && e.detail.selectedOption) {
        newValue = parseInt(e.detail.selectedOption.value, 10);
      } else if (e.target && e.target.selectedOption) {
        newValue = parseInt(e.target.selectedOption.value, 10);
      } else {
        // Fallback: lấy trực tiếp từ select
        const selectedOption = statusSelect.selectedOption;
        newValue = selectedOption ? parseInt(selectedOption.value, 10) : 1;
      }

      setFormData((prev) => ({ ...prev, status: newValue }));
    };

    // Thử cả hai event
    statusSelect.addEventListener("ui5-change", handler);
    statusSelect.addEventListener("change", handler);

    return () => {
      statusSelect.removeEventListener("ui5-change", handler);
      statusSelect.removeEventListener("change", handler);
    };
  }, []);

  // Save button handler
  useEffect(() => {
    const saveBtn = saveBtnRef.current;
    if (!saveBtn) return;

    const handler = () => {
      // Lấy status từ UI5 select component
      let currentStatus = formData.status;
      if (statusSelectRef.current && statusSelectRef.current.selectedOption) {
        currentStatus = parseInt(
          statusSelectRef.current.selectedOption.value,
          10
        );
      }

      // Lấy giá trị mới nhất từ UI5 components để đảm bảo đồng bộ
      const currentFormData = {
        ...formData,
        name: nameInputRef.current?.value || formData.name,
        phone: phoneInputRef.current?.value || formData.phone,
        email: emailInputRef.current?.value || formData.email,
        address: addressInputRef.current?.value || formData.address,
        status: currentStatus,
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

  if (!supplier) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Chỉnh sửa nhà cung cấp">
      <div className="form">
        <div className="form-row">
          <ui5-label class="form-label">Tên nhà cung cấp:</ui5-label>
          <ui5-input ref={nameInputRef} placeholder="Nhập tên nhà cung cấp" />
        </div>
        <div className="form-row">
          <ui5-label class="form-label">Số điện thoại:</ui5-label>
          <ui5-input ref={phoneInputRef} placeholder="Nhập số điện thoại" />
        </div>
        <div className="form-row">
          <ui5-label class="form-label">Email:</ui5-label>
          <ui5-input
            ref={emailInputRef}
            type="Email"
            placeholder="Nhập email"
          />
        </div>
        <div className="form-row">
          <ui5-label class="form-label">Địa chỉ:</ui5-label>
          <ui5-textarea ref={addressInputRef} placeholder="Nhập địa chỉ" />
        </div>
        <div className="form-row">
          <ui5-label class="form-label">Trạng thái:</ui5-label>
          <ui5-select ref={statusSelectRef}>
            <ui5-option value="1">Đang hoạt động</ui5-option>
            <ui5-option value="0">Ngừng hợp tác</ui5-option>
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

// Dialog Xóa nhà cung cấp
interface DeleteDialogProps extends DialogProps {
  supplier: Supplier | null;
  onConfirm: (supplier: Supplier) => void;
}

export const DeleteSupplierDialog = ({
  open,
  onClose,
  supplier,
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
      if (supplier) {
        onConfirm(supplier);
        onClose();
      }
    };
    deleteBtn.addEventListener("click", handler);
    return () => deleteBtn.removeEventListener("click", handler);
  }, [supplier, onConfirm, onClose]);

  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
  }, [onClose]);

  if (!supplier) return null;

  return (
    <ui5-dialog ref={dialogRef} header-text="Xác nhận xóa">
      <div className="form">
        <ui5-message-strip design="Critical" hide-close-button>
          Bạn có chắc chắn muốn xóa nhà cung cấp này không?
        </ui5-message-strip>

        <div>
          <strong>{supplier.name}</strong>
          <br />
          <small>Email: {supplier.email}</small>
          <br />
          <small>Địa chỉ: {supplier.address}</small>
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

// Dialog Thêm nhà cung cấp
interface AddDialogProps extends DialogProps {
  onAdd: (supplier: Omit<Supplier, "supplier_id">) => void;
}

export const AddSupplierDialog = ({ open, onClose, onAdd }: AddDialogProps) => {
  const dialogRef = useRef<any>(null);
  const addBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const nameInputRef = useRef<any>(null);
  const phoneInputRef = useRef<any>(null);
  const emailInputRef = useRef<any>(null);
  const addressInputRef = useRef<any>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    status: 1,
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.open = open;
    if (open) {
      // Reset form when opening
      setFormData({ name: "", phone: "", email: "", address: "", status: 1 });
    }
  }, [open]);

  useEffect(() => {
    const addBtn = addBtnRef.current;
    if (!addBtn) return;

    const handler = () => {
      if (formData.name && formData.phone && formData.email) {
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
  useEffect(() => handleInputChange("phone", phoneInputRef), []);
  useEffect(() => handleInputChange("email", emailInputRef), []);
  useEffect(() => handleInputChange("address", addressInputRef), []);

  return (
    <ui5-dialog ref={dialogRef} header-text="Thêm nhà cung cấp mới">
      <div className="form">
        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Tên nhà cung cấp
          </ui5-label>
          <ui5-input
            ref={nameInputRef}
            value={formData.name}
            placeholder="Nhập tên nhà cung cấp"
            required
          />
        </div>

        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Số điện thoại
          </ui5-label>
          <ui5-input
            ref={phoneInputRef}
            value={formData.phone}
            placeholder="Nhập số điện thoại"
            required
          />
        </div>

        <div className="form-row">
          <ui5-label class="form-label" required show-colon>
            Email
          </ui5-label>
          <ui5-input
            ref={emailInputRef}
            value={formData.email}
            type="Email"
            placeholder="Nhập email"
            required
          />
        </div>

        <div className="form-row">
          <ui5-label class="form-label" show-colon>
            Địa chỉ
          </ui5-label>
          <ui5-textarea
            ref={addressInputRef}
            value={formData.address}
            placeholder="Nhập địa chỉ"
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
