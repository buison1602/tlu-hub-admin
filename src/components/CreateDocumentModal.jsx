import { useState } from "react";
import { createDocument } from "../api/client";
import { useToast } from "../context/ToastContext";

const INITIAL = {
  title: "",
  description: "",
  subject: "",
  tags: "",
  type: "0",
  price: "0",
  accessLevel: "0",
  storageLink: "",
};

export default function CreateDocumentModal({ open, onClose, onSuccess }) {
  const { showToast } = useToast();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = "Vui lòng nhập tiêu đề";
    if (!form.storageLink.trim()) next.storageLink = "Vui lòng nhập link lưu trữ";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await createDocument({
        documentID: crypto.randomUUID(),
        title: form.title.trim(),
        description: form.description.trim(),
        type: Number(form.type),
        price: Number(form.price) || 0,
        accessLevel: Number(form.accessLevel),
        storageLink: form.storageLink.trim(),
        uploadDate: new Date().toISOString(),
        subject: form.subject.trim(),
        tags: form.tags.trim(),
        viewsCount: 0,
      });
      setForm(INITIAL);
      setErrors({});
      onSuccess();
      onClose();
    } catch {
      showToast("Tạo tài liệu thất bại", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!submitting) {
      setForm(INITIAL);
      setErrors({});
      onClose();
    }
  };

  const inputClass = (hasError) =>
    `w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary ${
      hasError ? "border-danger" : "border-gray-300"
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        aria-label="Đóng"
        onClick={handleClose}
      />
      <div className="relative bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-primary">Thêm tài liệu</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Field label="Tiêu đề *" error={errors.title}>
            <input type="text" value={form.title} onChange={set("title")} className={inputClass(errors.title)} />
          </Field>
          <Field label="Mô tả">
            <textarea value={form.description} onChange={set("description")} rows={3} className={inputClass()} />
          </Field>
          <Field label="Môn học">
            <input type="text" value={form.subject} onChange={set("subject")} className={inputClass()} />
          </Field>
          <Field label="Tags">
            <input type="text" value={form.tags} onChange={set("tags")} className={inputClass()} placeholder="tag1, tag2" />
          </Field>
          <Field label="Loại tài liệu">
            <select value={form.type} onChange={set("type")} className={inputClass()}>
              <option value="0">PDF</option>
              <option value="1">Word</option>
              <option value="2">Image</option>
              <option value="3">Other</option>
            </select>
          </Field>
          <Field label="Giá">
            <input type="number" min="0" value={form.price} onChange={set("price")} className={inputClass()} />
          </Field>
          <Field label="Cấp truy cập">
            <select value={form.accessLevel} onChange={set("accessLevel")} className={inputClass()}>
              <option value="0">Công khai</option>
              <option value="1">Đăng nhập</option>
              <option value="2">Trả phí</option>
            </select>
          </Field>
          <Field label="Link lưu trữ *" error={errors.storageLink}>
            <input type="text" value={form.storageLink} onChange={set("storageLink")} className={inputClass(errors.storageLink)} />
          </Field>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              disabled={submitting}
              className="flex-1 rounded-md px-4 py-2 font-medium border border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-md px-4 py-2 font-medium bg-primary text-white hover:bg-primary-dark disabled:opacity-60"
            >
              {submitting ? "Đang tạo..." : "Tạo tài liệu"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}
