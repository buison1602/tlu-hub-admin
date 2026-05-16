import { useState, useEffect, useCallback } from "react";
import { getAllDocuments } from "../api/client";
import DocumentTable from "../components/DocumentTable";
import CreateDocumentModal from "../components/CreateDocumentModal";

// Trang quản lý tài liệu
export default function DocumentsPage() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchDocuments = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllDocuments(1, 100);
      setDocuments(data?.documents ?? []);
    } catch {
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-primary">Quản lý Tài liệu</h2>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="rounded-md px-4 py-2 font-medium bg-primary text-white hover:bg-primary-dark transition-colors self-start sm:self-auto"
        >
          Thêm tài liệu
        </button>
      </div>

      <DocumentTable documents={documents} loading={loading} />

      <CreateDocumentModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={fetchDocuments}
      />
    </div>
  );
}
