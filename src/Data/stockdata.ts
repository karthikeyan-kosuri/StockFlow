const API_BASE_URL =
  import.meta.env.MODE === "production"
    ? "https://stockflow-n9d1.onrender.com"
    : "http://localhost:3000";

export const fetchInventoryItems = async () => {
  try {
    const res = await fetch(
      `${API_BASE_URL}/api/inventory/get-inventory-items`,
      {
        method: "GET",
        credentials: "include",
      },
    );
    const data = await res.json();
    console.log(data);
    if (res.ok) {
      console.log(data);
      return data;
    } else {
      console.error("Failed to fetch inventory items");
      return [];
    }
  } catch (error) {
    console.error("An error occurred while fetching inventory items");
    return [];
  }
};
