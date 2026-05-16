import { formatPrice, formatDateTime } from "../utils/format";

function SkeletonRows() {
  return Array.from({ length: 4 }).map((_, i) => (
    <tr key={i} className="animate-pulse">
      {Array.from({ length: 9 }).map((__, j) => (
        <td key={j} className="px-4 py-3">
          <div className="h-4 bg-gray-200 rounded w-full" />
        </td>
      ))}
    </tr>
  ));
}

export default function TransactionTable({
  transactions,
  loading,
  actionLoadingId,
  onApprove,
  onReject,
}) {
  if (loading) {
    return (
      <TableWrapper>
        <thead>
          <TableHead />
        </thead>
        <tbody>
          <SkeletonRows />
        </tbody>
      </TableWrapper>
    );
  }

  if (!transactions?.length) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center text-gray-500">
        Không có giao dịch nào đang chờ duyệt
      </div>
    );
  }

  return (
    <TableWrapper>
      <thead>
        <TableHead />
      </thead>
      <tbody>
        {transactions.map((tx, index) => {
          const busy = actionLoadingId === tx.transactionID;
          return (
            <tr
              key={tx.transactionID}
              className="border-t border-gray-100 hover:bg-surface transition-colors"
            >
              <td className="px-4 py-3 text-sm text-gray-600">{index + 1}</td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {tx.student?.name || "—"}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {tx.student?.email || "—"}
              </td>
              <td className="px-4 py-3 text-sm text-gray-900">
                {tx.document?.title || "—"}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">
                {formatPrice(tx.amount)}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">{tx.method || "—"}</td>
              <td className="px-4 py-3 text-sm text-gray-600 max-w-[120px] truncate">
                {tx.note || "—"}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                {formatDateTime(tx.createdAt)}
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2 flex-wrap">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onApprove(tx.transactionID)}
                    className="rounded-md px-3 py-1.5 text-sm font-medium bg-success text-white hover:bg-green-700 disabled:opacity-60"
                  >
                    {busy ? "..." : "Duyệt"}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onReject(tx.transactionID)}
                    className="rounded-md px-3 py-1.5 text-sm font-medium bg-danger text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    {busy ? "..." : "Từ chối"}
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </TableWrapper>
  );
}

function TableHead() {
  const cols = [
    "STT",
    "Sinh viên",
    "Email",
    "Tài liệu",
    "Số tiền",
    "Phương thức",
    "Ghi chú",
    "Ngày tạo",
    "Hành động",
  ];
  return (
    <tr className="bg-surface text-left">
      {cols.map((col) => (
        <th
          key={col}
          className="px-4 py-3 text-xs font-semibold text-primary uppercase tracking-wide"
        >
          {col}
        </th>
      ))}
    </tr>
  );
}

function TableWrapper({ children }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
      <table className="w-full min-w-[1000px]">{children}</table>
    </div>
  );
}
