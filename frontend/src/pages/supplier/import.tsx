import { useRef, useState, useEffect } from "react";
import { DialogProps } from "../../types";

// Dialog Import
export const ImportDialog = ({ open, onClose }: DialogProps) => {
  const dialogRef = useRef<any>(null);
  const importBtnRef = useRef<any>(null);
  const cancelBtnRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    dialog.open = open;
    if (open) {
      setSelectedFile(null);
    }
  }, [open]);

  useEffect(() => {
    const importBtn = importBtnRef.current;
    if (!importBtn) return;

    const handler = () => {
      if (selectedFile) {
        // Xử lý import file ở đây
        console.log("Import file:", selectedFile.name);
        onClose();
      }
    };
    importBtn.addEventListener("click", handler);
    return () => importBtn.removeEventListener("click", handler);
  }, [selectedFile, onClose]);

  useEffect(() => {
    const cancelBtn = cancelBtnRef.current;
    if (!cancelBtn) return;

    const handler = () => onClose();
    cancelBtn.addEventListener("click", handler);
    return () => cancelBtn.removeEventListener("click", handler);
  }, [onClose]);

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  return (
    <ui5-dialog ref={dialogRef} header-text="Import danh sách nhà cung cấp">
      <div className="form">
        <ui5-message-strip design="Information" hide-close-button>
          Chọn file Excel (.xlsx, .xls) hoặc CSV để import danh sách nhà cung
          cấp
        </ui5-message-strip>

        <div>
          <ui5-button design="Default" onclick={handleFileSelect}>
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
            }}
          >
            <strong>File đã chọn:</strong> {selectedFile.name}
            <br />
            <small>
              Kích thước: {(selectedFile.size / 1024).toFixed(2)} KB
            </small>
          </div>
        )}

        <div>
          <ui5-label>Format yêu cầu:</ui5-label>
          <ul style={{ fontSize: "0.875rem", color: "gray" }}>
            <li>Cột 1: Tên nhà cung cấp</li>
            <li>Cột 2: Số điện thoại</li>
            <li>Cột 3: Email</li>
            <li>Cột 4: Địa chỉ</li>
          </ul>
        </div>
      </div>

      <div slot="footer" className="dialog-footer">
        <ui5-button ref={cancelBtnRef} design="Default">
          Hủy
        </ui5-button>
        <ui5-button
          ref={importBtnRef}
          design="Emphasized"
          icon="upload"
          disabled={!selectedFile}
        >
          Import
        </ui5-button>
      </div>
    </ui5-dialog>
  );
};