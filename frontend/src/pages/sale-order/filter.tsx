import { useRef, useState, useEffect } from "react";
import { DialogProps } from "../../types";

interface FilterDialogProps extends DialogProps {
  onApplyFilter: (filters: any) => void;
}

export const FilterDialog = ({
  open,
  onClose,
  onApplyFilter,
}: FilterDialogProps) => {
  const dialogRef = useRef<any>(null);
  const applyBtnRef = useRef<any>(null);
  const resetBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);

  const [filters, setFilters] = useState({
    name: { operator: "contains", value: "" },
    email: { operator: "contains", value: "" },
    phone: { operator: "equal", value: "" },
    address: { operator: "contains", value: "" },
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.open = open;
  }, [open]);

  useEffect(() => {
    const applyBtn = applyBtnRef.current;
    if (!applyBtn) return;

    const handler = () => {
      onApplyFilter(filters);
      onClose();
    };
    applyBtn.addEventListener("click", handler);
    return () => applyBtn.removeEventListener("click", handler);
  }, [filters, onApplyFilter, onClose]);

  useEffect(() => {
    const resetBtn = resetBtnRef.current;
    if (!resetBtn) return;

    const handler = () => {
      setFilters({
        name: { operator: "contains", value: "" },
        email: { operator: "contains", value: "" },
        phone: { operator: "equal", value: "" },
        address: { operator: "contains", value: "" },
      });
    };
    resetBtn.addEventListener("click", handler);
    return () => resetBtn.removeEventListener("click", handler);
  }, []);

  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
  }, [onClose]);

  // Handler cho select + input
  const handleOperatorChange = (field: keyof typeof filters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [field]: { ...prev[field], operator: value },
    }));
  };

  const handleValueChange = (field: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: { ...prev[field], value } }));
  };

  return (
    <ui5-dialog ref={dialogRef} header-text="Lọc đơn bán hàng">
      <div className="form">
        {/* Tên */}
        <div className="form-row">
          <ui5-label class="form-label">Tên đơn bán hàng:</ui5-label>
          <ui5-select
            value={filters.name.operator}
            onchange={(e: any) => handleOperatorChange("name", e.target.value)}
          >
            <ui5-option value="contains">Contains</ui5-option>
            <ui5-option value="equal">Equal</ui5-option>
            <ui5-option value="notequal">Does not equal</ui5-option>
            <ui5-option value="startswith">Starts with</ui5-option>
          </ui5-select>
          <ui5-input
            value={filters.name.value}
            placeholder="Nhập tên"
            oninput={(e: any) => handleValueChange("name", e.target.value)}
          />
        </div>

        {/* Email */}
        <div className="form-row">
          <ui5-label class="form-label">Email:</ui5-label>
          <ui5-select
            value={filters.email.operator}
            onchange={(e: any) => handleOperatorChange("email", e.target.value)}
          >
            <ui5-option value="contains">Contains</ui5-option>
            <ui5-option value="equal">Equal</ui5-option>
            <ui5-option value="notequal">Does not equal</ui5-option>
          </ui5-select>
          <ui5-input
            value={filters.email.value}
            placeholder="Nhập email"
            oninput={(e: any) => handleValueChange("email", e.target.value)}
          />
        </div>

        {/* Số điện thoại */}
        <div className="form-row">
          <ui5-label class="form-label">Số điện thoại:</ui5-label>
          <ui5-select
            value={filters.phone.operator}
            onchange={(e: any) => handleOperatorChange("phone", e.target.value)}
          >
            <ui5-option value="equal">Equal</ui5-option>
            <ui5-option value="notequal">Does not equal</ui5-option>
            <ui5-option value="contains">Contains</ui5-option>
          </ui5-select>
          <ui5-input
            value={filters.phone.value}
            placeholder="Nhập số điện thoại"
            oninput={(e: any) => handleValueChange("phone", e.target.value)}
          />
        </div>

        {/* Địa chỉ */}
        <div className="form-row">
          <ui5-label class="form-label">Địa chỉ:</ui5-label>
          <ui5-select
            value={filters.address.operator}
            onchange={(e: any) =>
              handleOperatorChange("address", e.target.value)
            }
          >
            <ui5-option value="contains">Contains</ui5-option>
            <ui5-option value="equal">Equal</ui5-option>
            <ui5-option value="notequal">Does not equal</ui5-option>
          </ui5-select>
          <ui5-input
            value={filters.address.value}
            placeholder="Nhập địa chỉ"
            oninput={(e: any) => handleValueChange("address", e.target.value)}
          />
        </div>
      </div>

      <div
        slot="footer"
        className="dialog-footer"
        style={{ justifyContent: "space-between" }}
      >
        <ui5-button ref={resetBtnRef} design="Default">
          Đặt lại
        </ui5-button>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <ui5-button ref={cancelBtnRef} design="Default">
            Hủy
          </ui5-button>
          <ui5-button ref={applyBtnRef} design="Emphasized" icon="filter">
            Áp dụng
          </ui5-button>
        </div>
      </div>
    </ui5-dialog>
  );
};