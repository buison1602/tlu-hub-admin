// Định dạng tiền tệ, ngày tháng cho giao diện

const TYPE_LABELS = {
  0: "PDF",
  1: "Word",
  2: "Image",
  3: "Other",
};

const ACCESS_LABELS = {
  0: "Công khai",
  1: "Đăng nhập",
  2: "Trả phí",
};

export function formatType(type) {
  return TYPE_LABELS[type] ?? "Khác";
}

export function formatAccessLevel(level) {
  return ACCESS_LABELS[level] ?? "—";
}

export function formatPrice(price) {
  if (!price || price === 0) return "Miễn phí";
  return `${Number(price).toLocaleString("vi-VN")} ₫`;
}

export function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

export function formatDateTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  const hours = String(d.getHours()).padStart(2, "0");
  const minutes = String(d.getMinutes()).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${hours}:${minutes} ${day}/${month}/${year}`;
}
