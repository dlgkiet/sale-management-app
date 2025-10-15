import { useRef, useState, useEffect } from "react";
import { DialogProps } from "../../types";
import { importCustomers } from "../../api/api";

// Dialog Import
export const ImportDialog = ({ open, onClose }: DialogProps) => {
  const dialogRef = useRef<any>(null);
  const importBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const selectFileBtnRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importResult, setImportResult] = useState<any>(null);
  const [importError, setImportError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.open = open;
    if (open) {
      setSelectedFile(null);
      setImportResult(null);
      setImportError(null);
    }
  }, [open]);

  // Control disabled state của Import button
  useEffect(() => {
    const importBtn = importBtnRef.current;
    if (!importBtn) return;

    importBtn.disabled = !selectedFile;
    console.log("Import button disabled:", !selectedFile);
  }, [selectedFile]);

  // Button chọn file
  useEffect(() => {
    const selectFileBtn = selectFileBtnRef.current;
    if (!selectFileBtn) return;

    const handler = () => {
      console.log("Chọn file button clicked");
      fileInputRef.current?.click();
    };

    selectFileBtn.addEventListener("click", handler);
    return () => selectFileBtn.removeEventListener("click", handler);
  }, []);

  // Button import
  useEffect(() => {
    const importBtn = importBtnRef.current;
    if (!importBtn) return;

    const handler = async () => {
      if (selectedFile) {
        try {
          const data = await importCustomers(selectedFile);
          setImportResult(data);
          setImportError(null);
          console.log("Import result:", data);
          // Có thể đóng dialog sau khi import thành công
          // setTimeout(() => onClose(), 2000);
        } catch (err) {
          setImportError("Lỗi khi import: " + (err as Error).message);
          setImportResult(null);
        }
      }
    };
    importBtn.addEventListener("click", handler);
    return () => importBtn.removeEventListener("click", handler);
  }, [selectedFile, onClose]);

  // Button hủy
  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
  }, [onClose]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log("File selected:", file.name);
      setSelectedFile(file);
    }
  };

  return (
    <ui5-dialog ref={dialogRef} header-text="Import danh sách khách hàng">
      <div className="form">
        <ui5-message-strip design="Information" hide-close-button>
          Chọn file Excel (.xlsx, .xls) hoặc CSV để import danh sách khách hàng
        </ui5-message-strip>

        <div>
          <ui5-button ref={selectFileBtnRef} design="Default">
            Chọn file
          </ui5-button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </div>

        {selectedFile && (
          <div
            style={{
              padding: "0.5rem",
              backgroundColor: "#f5f5f5",
              borderRadius: "4px",
              marginTop: "0.5rem",
            }}
          >
            <strong>File đã chọn:</strong> {selectedFile.name}
            <br />
            <small>
              Kích thước: {(selectedFile.size / 1024).toFixed(2)} KB
            </small>
          </div>
        )}

        <div style={{ marginTop: "1rem" }}>
          <ui5-label>Format yêu cầu:</ui5-label>
          <ul style={{ fontSize: "0.875rem", color: "gray", marginTop: "0.5rem" }}>
            <li>Cột 1: Tên khách hàng</li>
            <li>Cột 2: Số điện thoại</li>
            <li>Cột 3: Email</li>
            <li>Cột 4: Địa chỉ</li>
          </ul>
        </div>

        {importResult && (
          <ui5-message-strip design="Positive">
            Import thành công: {importResult.importedCount} bản ghi. Lỗi:{' '}
            {importResult.errors?.length || 0}
          </ui5-message-strip>
        )}

        {importError && (
          <ui5-message-strip design="Negative">
            {importError}
          </ui5-message-strip>
        )}
      </div>

      <div slot="footer" className="dialog-footer">
        <ui5-button ref={cancelBtnRef} design="Default">
          Hủy
        </ui5-button>
        <ui5-button
          ref={importBtnRef}
          design="Emphasized"
          icon="upload"
        >
          Import
        </ui5-button>
      </div>
    </ui5-dialog>
  );
};