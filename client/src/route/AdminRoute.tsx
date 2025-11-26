import { Navigate } from "react-router-dom";
import { useAppSelector } from "../redux/store/store";
import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";

interface JwtPayload {
  role?: string;
}

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const token = useAppSelector((state) => state.authUserReducer.token);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode<JwtPayload>(token);
        setRole(decoded.role || null);
      } catch {
        console.error("Token không hợp lệ");
        setRole(null);
      }
    } else {
      setRole(null);
    }
    setLoading(false);
  }, [token]);

  if (loading) return <div>Đang kiểm tra quyền...</div>;

  if (!token) return <Navigate to="/sign-in" replace />;

  if (role !== "admin") return <Navigate to="/" replace />;

  return <>{children}</>;
};

export default AdminRoute;
