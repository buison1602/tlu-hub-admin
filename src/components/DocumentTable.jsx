import {
  formatType,
  formatAccessLevel,
  formatPrice,
  formatDate,
} from "../utils/format";

function SkeletonRows({ cols = 8 }) {
  return Array.from({ length: 5 }).map((_, i) => (
    <tr key={i} className="animate-pulse">
      {Array.from({ length: cols }).map((__, j) => (
        <td key={j} className="px-4 py-3">
          <div className="h-4 bg-gray-200 rounded w-full" />
        </td>
      ))}
    </tr>
  ));
}

// Bảng danh sách tài liệu
export default function DocumentTable({ documents, loading }) {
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

  if (!documents?.length) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center text-gray-500">
        Không có tài liệu nào
      </div>
    );
  }

  return (
    <TableWrapper>
      <thead>
        <TableHead />
      </thead>
      <tbody>
        {documents.map((doc, index) => (
          <tr
            key={doc.documentID}
            className="border-t border-gray-100 hover:bg-surface transition-colors"
          >
            <td className="px-4 py-3 text-sm text-gray-600">{index + 1}</td>
            <td className="px-4 py-3 text-sm font-medium text-gray-900">{doc.title}</td>
            <td className="px-4 py-3 text-sm text-gray-600">{doc.subject || "—"}</td>
            <td className="px-4 py-3 text-sm text-gray-600">{formatType(doc.type)}</td>
            <td className="px-4 py-3 text-sm text-gray-600">{formatPrice(doc.price)}</td>
            <td className="px-4 py-3 text-sm text-gray-600">
              {formatAccessLevel(doc.accessLevel)}
            </td>
            <td className="px-4 py-3 text-sm text-gray-600">{doc.viewsCount ?? 0}</td>
            <td className="px-4 py-3 text-sm text-gray-600">{formatDate(doc.uploadDate)}</td>
          </tr>
        ))}
      </tbody>
    </TableWrapper>
  );
}

function TableHead() {
  const cols = [
    "STT",
    "Tiêu đề",
    "Môn học",
    "Loại",
    "Giá",
    "Cấp truy cập",
    "Lượt xem",
    "Ngày tải lên",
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
      <table className="w-full min-w-[800px]">{children}</table>
    </div>
  );
}
