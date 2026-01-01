interface Supplier {
  id: string
  name: string
  contact: string
  email: string
  phone: string
  address: string
}

const suppliers: Supplier[] = [
  {
    id: "SUP001",
    name: "DairyFresh Suppliers",
    contact: "Rajesh Kumar",
    email: "rajesh@dairyfresh.com",
    phone: "+91-9876543210",
    address: "12, MG Road, Delhi",
  },
  {
    id: "SUP002",
    name: "Cheese World",
    contact: "Anita Sharma",
    email: "anita@cheeseworld.com",
    phone: "+91-9123456780",
    address: "45, Brigade Road, Bangalore",
  },
  {
    id: "SUP003",
    name: "Healthy Bakes",
    contact: "Arun Nair",
    email: "arun@healthybakes.in",
    phone: "+91-9812345678",
    address: "22, Park Street, Kolkata",
  },
  {
    id: "SUP004",
    name: "Premium Grains Ltd",
    contact: "Sandeep Singh",
    email: "sandeep@premiumgrains.com",
    phone: "+91-9898765432",
    address: "78, Charminar Road, Hyderabad",
  },
  {
    id: "SUP005",
    name: "Olive Gold Imports",
    contact: "Priya Menon",
    email: "priya@olivegold.com",
    phone: "+91-9001234567",
    address: "16, Marine Drive, Mumbai",
  },
  {
    id: "SUP006",
    name: "Tea Masters",
    contact: "Kiran Patel",
    email: "kiran@teamasters.in",
    phone: "+91-9876012345",
    address: "10, Ashram Road, Ahmedabad",
  },
  {
    id: "SUP007",
    name: "Condiment Hub",
    contact: "Nisha Verma",
    email: "nisha@condimenthub.com",
    phone: "+91-9701122334",
    address: "55, Connaught Place, Delhi",
  },
  {
    id: "SUP008",
    name: "Snack Nation",
    contact: "Rahul Yadav",
    email: "rahul@snacknation.in",
    phone: "+91-9819988776",
    address: "88, MG Road, Pune",
  },
  {
    id: "SUP009",
    name: "Care Plus Distributors",
    contact: "Meera Joshi",
    email: "meera@careplus.com",
    phone: "+91-9765123098",
    address: "34, Residency Road, Chennai",
  },
  {
    id: "SUP010",
    name: "Herbal Health Co",
    contact: "Vikram Chauhan",
    email: "vikram@herbalhealth.com",
    phone: "+91-9756123450",
    address: "7, Civil Lines, Lucknow",
  },
]

export default suppliers
const API_BASE_URL =
  import.meta.env.MODE === "production"
    ? "https://stockflow-n9d1.onrender.com"
    : "http://localhost:3000";
const categoryOptions = [
  { value: "raw materials", label: "Raw Materials" },
  { value: "finished goods", label: "Finished Goods" },
  { value: "logistics", label: "Logistics" },
];
const fetchSuppliersBuyers = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/snb/get-suppliers-buyers`, {method: "GET", credentials:"include" });
    const data = await res.json();
    console.log(data);
    if (res.ok) {
      console.log(data);
      return data;
    } else {
      console.error("Failed to fetch suppliers and buyers");
      return [];
    }
  } catch (error) {
    console.error("An error occurred while fetching suppliers and buyers");
    return [];
  }
};

export { fetchSuppliersBuyers,categoryOptions };
