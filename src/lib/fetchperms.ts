export async function getUserperms() {
  const API_BASE_URL =
    import.meta.env.MODE === "production"
      ? "https://stockflow-n9d1.onrender.com"
      : "http://localhost:3000";
  const res = await fetch(`${API_BASE_URL}/api/checkauth`, {
    credentials: "include",
  });
  const data = await res.json();
  if (!data.msg) return null;
  return {
    permissions: data.msg.permissions,
    role: data.msg.role,
  };
}
