import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Bảo vệ route admin — chuyển về /login nếu chưa đăng nhập
export default function AuthGuard({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <p className="text-primary">Đang tải...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
