import { useState, useEffect, useCallback } from "react";
import {
  getPendingTransactions,
  approveTransaction,
  rejectTransaction,
} from "../api/client";
import { useToast } from "../context/ToastContext";
import TransactionTable from "../components/TransactionTable";

export default function TransactionsPage() {
  const { showToast } = useToast();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getPendingTransactions();
      setTransactions(Array.isArray(data) ? data : []);
    } catch {
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleApprove = async (transactionID) => {
    setActionLoadingId(transactionID);
    try {
      await approveTransaction(transactionID);
      setTransactions((prev) =>
        prev.filter((t) => t.transactionID !== transactionID)
      );
      showToast("Đã duyệt giao dịch");
    } catch {
      showToast("Duyệt giao dịch thất bại", "error");
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (transactionID) => {
    setActionLoadingId(transactionID);
    try {
      await rejectTransaction(transactionID);
      setTransactions((prev) =>
        prev.filter((t) => t.transactionID !== transactionID)
      );
      showToast("Đã từ chối giao dịch");
    } catch {
      showToast("Từ chối giao dịch thất bại", "error");
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-primary">Giao dịch chờ duyệt</h2>
          <p className="text-sm text-gray-600 mt-1">
            Danh sách các giao dịch đang chờ admin xác nhận
          </p>
        </div>
        <button
          type="button"
          onClick={fetchTransactions}
          disabled={loading}
          className="rounded-md px-4 py-2 font-medium border border-primary text-primary hover:bg-white transition-colors self-start disabled:opacity-60"
        >
          Làm mới
        </button>
      </div>

      <TransactionTable
        transactions={transactions}
        loading={loading}
        actionLoadingId={actionLoadingId}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
