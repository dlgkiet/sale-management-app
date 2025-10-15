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
    price: { operator: "contains", value: "" },
    category: { operator: "equal", value: "" },
    unit: { operator: "contains", value: "" },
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
        price: { operator: "contains", value: "" },
        category: { operator: "equal", value: "" },
        unit: { operator: "contains", value: "" },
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
    <ui5-dialog ref={dialogRef} header-text="Lọc sản phẩm">
      <div className="form">
        {/* Tên */}
        <div className="form-row">
          <ui5-label class="form-label">Tên sản phẩm:</ui5-label>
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

        {/* Price */}
        <div className="form-row">
          <ui5-label class="form-label">Đơn giá</ui5-label>
          <ui5-select
            value={filters.price.operator}
            onchange={(e: any) => handleOperatorChange("price", e.target.value)}
          >
            <ui5-option value="contains">Contains</ui5-option>
            <ui5-option value="equal">Equal</ui5-option>
            <ui5-option value="notequal">Does not equal</ui5-option>
          </ui5-select>
          <ui5-input
            value={filters.price.value}
            placeholder="Nhập price"
            oninput={(e: any) => handleValueChange("price", e.target.value)}
          />
        </div>

        {/* Danh mục */}
        <div className="form-row">
          <ui5-label class="form-label">Danh mục:</ui5-label>
          <ui5-select
            value={filters.category.operator}
            onchange={(e: any) =>
              handleOperatorChange("category", e.target.value)
            }
          >
            <ui5-option value="equal">Equal</ui5-option>
            <ui5-option value="notequal">Does not equal</ui5-option>
            <ui5-option value="contains">Contains</ui5-option>
          </ui5-select>
          <ui5-input
            value={filters.category.value}
            placeholder="Nhập tên danh mục"
            oninput={(e: any) => handleValueChange("category", e.target.value)}
          />
        </div>

        {/* Đơn vị tính */}
        <div className="form-row">
          <ui5-label class="form-label">Đơn vị tính:</ui5-label>
          <ui5-select
            value={filters.unit.operator}
            onchange={(e: any) => handleOperatorChange("unit", e.target.value)}
          >
            <ui5-option value="contains">Contains</ui5-option>
            <ui5-option value="equal">Equal</ui5-option>
            <ui5-option value="notequal">Does not equal</ui5-option>
          </ui5-select>
          <ui5-input
            value={filters.unit.value}
            placeholder="Nhập đơn vị tính"
            oninput={(e: any) => handleValueChange("unit", e.target.value)}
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