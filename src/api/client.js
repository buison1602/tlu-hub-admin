// Cấu hình API và các hàm gọi endpoint
const BASE_URL = "https://tailieutlu-backend.onrender.com";

export async function apiFetch(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const err = new Error(`API error: ${res.status}`);
    err.status = res.status;
    throw err;
  }

  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export function loginApi(userName, password) {
  return apiFetch("/api/Auth/login", {
    method: "POST",
    body: JSON.stringify({ userName, password }),
  });
}

export function logoutApi(studentID) {
  return apiFetch(`/api/Auth/Logout/${studentID}`, { method: "POST" });
}

export function getAllDocuments(pageNumber = 1, pageSize = 100) {
  return apiFetch(
    `/api/Document/all?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );
}

export function createDocument(body) {
  return apiFetch("/api/Document", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function getPendingTransactions() {
  return apiFetch("/api/Transaction/pending");
}

export function approveTransaction(transactionID) {
  return apiFetch(`/api/Transaction/verify/${transactionID}`, {
    method: "PUT",
  });
}

export function rejectTransaction(transactionID) {
  return apiFetch(`/api/Transaction/cancel/${transactionID}`, {
    method: "PUT",
  });
}
