import { useRef, useState, useEffect } from "react";
import { DialogProps } from "../../types";
import { exportCustomers } from "../../api/api";

export const ExportDialog = ({ open, onClose }: DialogProps) => {
  const dialogRef = useRef<any>(null);
  const exportBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const [exportFormat, setExportFormat] = useState("excel");
  const formatSelectRef = useRef<any>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.open = open;
  }, [open]);

  useEffect(() => {
    const exportBtn = exportBtnRef.current;
    if (!exportBtn) return;
    const handler = () => {
      if (exportFormat === "excel") {
        exportCustomers();
      } else {
        console.log("Format không hỗ trợ:", exportFormat);
      }
      onClose();
    };
    exportBtn.addEventListener("ui5-click", handler);
    return () => exportBtn.removeEventListener("ui5-click", handler);
  }, [exportFormat, onClose]);

  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;
    const handler = () => onClose();
    cancelBtn.addEventListener("ui5-click", handler);
    return () => cancelBtn.removeEventListener("ui5-click", handler);
  }, [onClose]);

  useEffect(() => {
    const select = formatSelectRef.current;
    if (!select) return;
    const handler = (e: any) => {
      setExportFormat(e.detail.selectedOption.value);
    };
    select.addEventListener("ui5-change", handler);
    return () => select.removeEventListener("ui5-change", handler);
  }, []);

  return (
    <ui5-dialog ref={dialogRef} header-text="Export danh sách khách hàng">
      <div className="form">
        <ui5-message-strip design="Information" hide-close-button>
          Chọn định dạng để export danh sách khách hàng
        </ui5-message-strip>

        <div className="form-row">
          <ui5-label class="form-label">Định dạng file:</ui5-label>
          <ui5-select ref={formatSelectRef}>
            <ui5-option value="excel" selected>
              Excel (.xlsx)
            </ui5-option>
            <ui5-option value="csv">CSV (.csv)</ui5-option>
            <ui5-option value="pdf">PDF (.pdf)</ui5-option>
          </ui5-select>
        </div>
      </div>

      <div slot="footer" className="dialog-footer">
        <ui5-button ref={cancelBtnRef} design="Default">
          Hủy
        </ui5-button>
        <ui5-button ref={exportBtnRef} design="Emphasized" icon="download">
          Export
        </ui5-button>
      </div>
    </ui5-dialog>
  );
};