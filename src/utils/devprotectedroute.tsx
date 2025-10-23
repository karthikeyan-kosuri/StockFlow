import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function DevProtectedRoute() {
const API_BASE_URL =
    import.meta.env.MODE === "production" ? "https://stockflow-n9d1.onrender.com" : "http://localhost:3000";
  const [auth, setauth] = useState<null | Boolean>(null);
  useEffect(() => {
    const checkauth = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/dev/checkauth`, {
          method: "GET",
          credentials: "include",
        });
        if (res.ok) {
          setauth(true);
        } else {
          setauth(false);
        }
      } catch (error) {
        setauth(false);
      }
    };
    checkauth();
  });
  if (auth === null) {
    return <div>authenticating please wait...</div>;
  }
  if (!auth) {
    return <Navigate to="/devlogin" replace />;
  }
  return <Outlet />;
}
