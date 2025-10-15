import { useRef, useState, useEffect } from "react";
import { DialogProps } from "../../types";

// Dialog Export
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
      // Xử lý export ở đây
      console.log("Export format:", exportFormat);
      onClose();
    };
    exportBtn.addEventListener("click", handler);
    return () => exportBtn.removeEventListener("click", handler);
  }, [exportFormat, onClose]);

  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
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
    <ui5-dialog ref={dialogRef} header-text="Export danh sách đơn bán hàng">
      <div className="form">
        <ui5-message-strip design="Information" hide-close-button>
          Chọn định dạng để export danh sách đơn bán hàng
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