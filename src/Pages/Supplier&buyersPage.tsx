import { DataTable } from "@/components/data-table";
import { sbColumns, type SupplierBuyer } from "@/components/s&bcolumn";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchSuppliersBuyers, categoryOptions } from "@/Data/supplierdata";
import { CirclePlus } from "lucide-react";
import { useEffect, useState } from "react";

export default function SupplierPage() {
  const [sbData, setSbdata] = useState<SupplierBuyer[]>([]);
  useEffect(() => {
    const loadData = async () => {
      const data = await fetchSuppliersBuyers();
      setSbdata(data);
    };
    loadData();
  }, []);
  const [formdata, setformdata] = useState({
    name: "",
    type: "",
    contact: "",
    email: "",
    company: "",
    categories: "",
    location: "",
  });
  const [formStatus, setformStatus] = useState<{
    submitted: Boolean;
    success: Boolean;
    message: String;
  }>({ submitted: false, success: false, message: "" });
  
  const API_BASE_URL =
    import.meta.env.MODE === "production"
      ? "https://stockflow-n9d1.onrender.com"
      : "http://localhost:3000";

  const handlechange = async (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setformdata((prev) => ({ ...prev, [id]: value }));
  };

  const handlesubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/snb/add-supplier-buyer`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formdata),
      });
      const data = await res.json();
      if (res.ok) {
        setformStatus({
          submitted: true,
          success: true,
          message: "Supplier/buyer added successfully",
        });
      } else {
        setformStatus({
          submitted: true,
          success: false,
          message: data.message || "Failed",
        });
      }
    } catch (error) {
      setformStatus({
        submitted: false,
        success: false,
        message: "An error occurred. Please try again.",
      });
    }
    setformdata({
      name: "",
      type: "",
      contact: "",
      email: "",
      company: "",
      categories: "",
      location: "",
    });
  };
  return (
    <div className="flex w-full max-w-full flex-col p-3">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Suppliers & Buyers</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-black text-white hover:bg-gray-800">
              <CirclePlus />
              Add Supplier/Buyer
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Supplier / Buyer</DialogTitle>
            </DialogHeader>
            {formStatus.submitted && (<div>{formStatus.message}</div>)}
            <form className="space-y-4" onSubmit={handlesubmit}>
              <div>
                <Label className="block text-sm font-medium">Name</Label>
                <Input
                  id="name"
                  value={formdata.name}
                  onChange={handlechange}
                  type="text"
                  placeholder="Enter name"
                  className="mt-1 w-full rounded border px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="block text-sm font-medium mb-1">Type</Label>
                  <select
                    id="type"
                    value={formdata.type}
                    onChange={handlechange}
                    className="w-full rounded border px-3 py-2 text-sm"
                  >
                    <option value="">Select Type</option>
                    <option value="supplier">Supplier</option>
                    <option value="buyer">Buyer</option>
                  </select>
                </div>

                <div>
                  <Label className="block text-sm font-medium mb-1">
                    Category
                  </Label>
                  <select
                    id="categories"
                    value={formdata.categories}
                    onChange={handlechange}
                    className="w-full rounded border px-3 py-2 text-sm"
                  >
                    <option value="">Select Category</option>
                    {categoryOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col space-y-2">
                  <Label>Contact</Label>
                  <Input
                    id="contact"
                    value={formdata.contact}
                    type="text"
                    onChange={handlechange}
                    placeholder=" +91-9876543210"
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <Label>Email</Label>
                  <Input
                    id="email"
                    value={formdata.email}
                    type="email"
                    onChange={handlechange}
                    placeholder="abc@example.com"
                  />
                </div>
              </div>
              <div className="flex flex-col space-y-2">
                <Label>Company</Label>
                <Input
                  id="company"
                  value={formdata.company}
                  type="text"
                  onChange={handlechange}
                  placeholder="Enter company name"
                />
              </div>
              <div className="flex flex-col space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formdata.location}
                  type="text"
                  onChange={handlechange}
                  placeholder="Enter Address"
                />
              </div>

              <div className="flex justify-end gap-2">
                <DialogClose asChild>
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </DialogClose>
                <Button
                  type="submit"
                  className="bg-black text-white hover:bg-gray-800"
                >
                  Add
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex-1">
        <DataTable columns={sbColumns} data={sbData} />
      </div>
    </div>
  );
}
