import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { columns, type Stock } from "../components/Stockcolumn";
import { DataTable } from "../components/data-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchInventoryItems } from "@/Data/stockdata";
import categories from "@/Data/categorydata";
import { fetchSuppliersBuyers } from "@/Data/supplierdata";
import {
  Pie,
  PieChart,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import chartData from "@/Data/Chartdata";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import inflowData from "@/Data/stockinflowdata";
import {
  Dialog,
  DialogClose,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogContent,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";

export default function Inventory() {
  const [inventoryData, setInventoryData] = useState<Stock[]>([]);
  const [snbData, setSnbData] = useState<any[]>([]);
  const [updateSku, setUpdateSku] = useState("");
  const [sellSku, setSellSku] = useState("");
  const [sellBuyer, setSellBuyer] = useState("");
  const [updateQuantity, setUpdateQuantity] = useState("");
  const [sellQuantity, setSellQuantity] = useState("");
  const [updateStatus, setUpdateStatus] = useState<{
    submitted: Boolean;
    success: Boolean;
    message: String;
  }>({ submitted: false, success: false, message: "" });
  const [sellStatus, setSellStatus] = useState<{
    submitted: Boolean;
    success: Boolean;
    message: String;
  }>({ submitted: false, success: false, message: "" });

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchInventoryItems();
      setInventoryData(data);

      const supplierBuyerData = await fetchSuppliersBuyers();
      setSnbData(supplierBuyerData);
    };
    loadData();
  }, []);

  const [formdata, setformdata] = useState({
    supplier: "",
    itemName: "",
    category: "",
    sku: "",
    description: "",
    quantity: "",
    minLevel: "",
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
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, value } = e.target;
    setformdata((prev) => ({ ...prev, [id]: value }));
  };

  const reloadInventoryData = async () => {
    const updatedData = await fetchInventoryItems();
    setInventoryData(updatedData);
  };

  const handlesubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        supplier: formdata.supplier,
        itemName: formdata.itemName,
        category: formdata.category,
        sku: formdata.sku,
        description: formdata.description,
        stock: {
          quantity: Number(formdata.quantity),
          minLevel: Number(formdata.minLevel),
        },
      };

      const res = await fetch(
        `${API_BASE_URL}/api/inventory/add-inventory-item`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(payload),
        },
      );
      const data = await res.json();
      if (res.ok) {
        setformStatus({
          submitted: true,
          success: true,
          message: "Inventory item added successfully",
        });
        await reloadInventoryData();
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
      supplier: "",
      itemName: "",
      category: "",
      sku: "",
      description: "",
      quantity: "",
      minLevel: "",
    });
  };

  const handleUpdateStockSubmit = async () => {
    if (!updateSku || !updateQuantity) {
      setUpdateStatus({
        submitted: true,
        success: false,
        message: "Select SKU and enter quantity",
      });
      return;
    }

    try {
      const res = await fetch(
        `${API_BASE_URL}/api/inventory/update-inventory-item/${updateSku}`,
        {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ quantity: Number(updateQuantity) }),
        },
      );

      const data = await res.json();
      if (res.ok) {
        setUpdateStatus({
          submitted: true,
          success: true,
          message: data.msg || "Stock updated successfully",
        });
        setUpdateQuantity("");
        await reloadInventoryData();
      } else {
        setUpdateStatus({
          submitted: true,
          success: false,
          message: data.msg || data.message || "Failed",
        });
      }
    } catch (error) {
      setUpdateStatus({
        submitted: true,
        success: false,
        message: "An error occurred. Please try again.",
      });
    }
  };

  const handleSellStockSubmit = async () => {
    if (!sellSku || !sellQuantity || !sellBuyer) {
      setSellStatus({
        submitted: true,
        success: false,
        message: "Select SKU, buyer and enter quantity",
      });
      return;
    }

    const selectedBuyer = buyersList.find((buyer) => buyer._id === sellBuyer);

    try {
      const res = await fetch(
        `${API_BASE_URL}/api/inventory/sell-inventory-item/${sellSku}`,
        {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            quantity: Number(sellQuantity),
            buyer: sellBuyer,
            note: selectedBuyer?.name
              ? `Sold to ${selectedBuyer.name}`
              : undefined,
          }),
        },
      );

      const data = await res.json();
      if (res.ok) {
        setSellStatus({
          submitted: true,
          success: true,
          message: data.msg || "Stock sold successfully",
        });
        setSellQuantity("");
        await reloadInventoryData();
      } else {
        setSellStatus({
          submitted: true,
          success: false,
          message: data.msg || data.message || "Failed",
        });
      }
    } catch (error) {
      setSellStatus({
        submitted: true,
        success: false,
        message: "An error occurred. Please try again.",
      });
    }
  };

  const inventoryItems = inventoryData as any[];
  const updateSelectedItem = inventoryItems.find(
    (item) => item.sku === updateSku,
  );
  const sellSelectedItem = inventoryItems.find((item) => item.sku === sellSku);

  const buyersList = snbData.filter(
    (item) => String(item.type).toLowerCase() === "buyer",
  );

  const suppliersList = snbData.filter(
    (item) => String(item.type).toLowerCase() === "supplier",
  );

  const tableData: Stock[] = inventoryItems.map((item) => {
    let supplierName = "-";

    if (typeof item.supplier === "object" && item.supplier?.name) {
      supplierName = item.supplier.name;
    } else {
      const matchedSupplier = suppliersList.find(
        (supplier) =>
          supplier._id === item.supplier ||
          supplier.id === item.supplier ||
          String(supplier._id) === String(item.supplier),
      );
      supplierName = matchedSupplier?.name || item.supplier || "-";
    }

    return {
      productName: item.itemName || item.productName || "",
      category: item.category || "",
      sku: item.sku || "",
      description: item.description || "",
      units: item.stock?.quantity ?? item.units ?? 0,
      supplier: supplierName,
      stockMinThreshold: item.stock?.minLevel ?? item.stockMinThreshold ?? 0,
    };
  });

  const chartconfig = {
    Dairy: { label: "Dairy", color: "var(--chart-1)" },
    Bakery: { label: "Bakery", color: "var(--chart-2)" },
    Grains: { label: "Grains", color: "var(--chart-3)" },
    Grocery: { label: "Grocery", color: "var(--chart-4)" },
    Condiments: { label: "Condiments", color: "var(--chart-5)" },
    Snacks: { label: "Snacks", color: "var(--chart-1)" },
    Personal_Care: { label: "Personal Care", color: "var(--chart-3)" },
    Beverages: { label: "Bevarages", color: "var(--chart-5)" },
  };

  return (
    <div className="flex w-full max-w-full flex-col p-4 md:p-6">
      <Tabs defaultValue="items">
        <TabsList className="gap-2 m-2 grid w-full grid-cols-3">
          <TabsTrigger
            value="items"
            className="px-3 md:px-5 py-2 text-xs md:text-sm"
          >
            All Items
          </TabsTrigger>
          <TabsTrigger
            value="stock-operations"
            className="px-3 md:px-5 py-2 text-xs md:text-sm"
          >
            Stock Operations
          </TabsTrigger>
          <TabsTrigger
            value="stock-movement"
            className="px-3 md:px-5 py-2 text-xs md:text-sm"
          >
            Stock Movement
          </TabsTrigger>
        </TabsList>

        {/* All items tab */}
        <TabsContent value="items">
          <div className="flex px-3 flex-col lg:flex-row gap-3">
            <div className="flex-1 overflow-x-auto">
              <DataTable columns={columns} data={tableData} />
            </div>
          </div>
        </TabsContent>

        {/* Stock operations tab */}
        <TabsContent value="stock-operations">
          <div className="flex flex-col lg:flex-row md:gap-10 p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              {/* Add Stock Card */}
              <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">
                    Add Stock
                  </CardTitle>
                  <CardDescription>
                    Add new stock items to your inventory.
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="default">Add Stock</Button>
                    </DialogTrigger>

                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-semibold">
                          Add New Stock
                        </DialogTitle>
                      </DialogHeader>

                      {formStatus.submitted && <div>{formStatus.message}</div>}

                      <form className="space-y-6" onSubmit={handlesubmit}>
                        {/* Grid Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {/* Product Name */}
                          <div className="space-y-2">
                            <Label htmlFor="itemName">Product Name</Label>
                            <Input
                              id="itemName"
                              value={formdata.itemName}
                              onChange={handlechange}
                              placeholder="Enter product name"
                              required
                            />
                          </div>

                          {/* Category */}
                          <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <select
                              id="category"
                              value={formdata.category}
                              onChange={handlechange}
                              className="w-full rounded border px-3 py-2 text-sm"
                              required
                            >
                              <option value="">Select category</option>
                              {categories.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* SKU */}
                          <div className="space-y-2">
                            <Label htmlFor="sku">SKU / Barcode</Label>
                            <Input
                              id="sku"
                              value={formdata.sku}
                              onChange={handlechange}
                              type="text"
                              placeholder="Enter SKU"
                              required
                            />
                          </div>

                          {/* Quantity */}
                          <div className="space-y-2">
                            <Label htmlFor="quantity">Quantity</Label>
                            <Input
                              id="quantity"
                              value={formdata.quantity}
                              onChange={handlechange}
                              type="number"
                              placeholder="Enter quantity"
                              required
                            />
                          </div>

                          {/* Supplier */}
                          <div className="space-y-2">
                            <Label htmlFor="supplier">Supplier</Label>
                            <select
                              id="supplier"
                              value={formdata.supplier}
                              onChange={handlechange}
                              className="w-full rounded border px-3 py-2 text-sm"
                              required
                            >
                              <option value="">Select supplier</option>
                              {suppliersList.map((supplier) => (
                                <option
                                  key={supplier._id || supplier.id}
                                  value={supplier._id || supplier.id}
                                >
                                  {supplier.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Min Threshold */}
                          <div className="space-y-2">
                            <Label htmlFor="minLevel">Min Threshold</Label>
                            <Input
                              id="minLevel"
                              value={formdata.minLevel}
                              onChange={handlechange}
                              type="number"
                              placeholder="Enter minimum threshold"
                              required
                            />
                          </div>

                          {/* Description (Full Width) */}
                          <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="description">Description</Label>
                            <Input
                              id="description"
                              value={formdata.description}
                              onChange={handlechange}
                              type="text"
                              placeholder="Enter description"
                            />
                          </div>
                        </div>

                        {/* Submit */}
                        <div className="flex justify-end gap-3">
                          <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogClose>
                          <Button type="submit">Save Stock</Button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </CardFooter>
              </Card>
              {/* Update Stock Card*/}
              <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">
                    Update Stock
                  </CardTitle>
                  <CardDescription>
                    Update existing stock details or quantities.
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="default">Update Stock</Button>
                    </DialogTrigger>

                    <DialogContent className="max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="font-bold text-xl">
                          Update Stock
                        </DialogTitle>
                      </DialogHeader>

                      {updateStatus.submitted && (
                        <div>{updateStatus.message}</div>
                      )}

                      <div className="grid grid-cols-2 gap-3 items-center mt-3">
                        {/* SKU */}
                        <Label className="text-right">SKU</Label>
                        <Select value={updateSku} onValueChange={setUpdateSku}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select SKU" />
                          </SelectTrigger>
                          <SelectContent>
                            {inventoryItems.map((item) => (
                              <SelectItem key={item.sku} value={item.sku}>
                                {item.sku}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        {/* Product Name */}
                        <Label className="text-right">Product Name</Label>
                        <Input
                          value={
                            updateSelectedItem?.itemName ||
                            updateSelectedItem?.productName ||
                            ""
                          }
                          disabled
                        />

                        {/* Current Stock */}
                        <Label className="text-right">Current Stock</Label>
                        <Input
                          value={
                            updateSelectedItem?.stock?.quantity?.toString() ||
                            updateSelectedItem?.units?.toString() ||
                            ""
                          }
                          disabled
                        />

                        {/* Add Quantity */}
                        <Label className="text-right">Add Quantity</Label>
                        <Input
                          type="number"
                          min="1"
                          placeholder="Enter quantity"
                          value={updateQuantity}
                          onChange={(e) => setUpdateQuantity(e.target.value)}
                        />
                      </div>

                      {/* Buttons */}
                      <div className="flex justify-end gap-3 mt-4">
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button
                          variant="default"
                          onClick={handleUpdateStockSubmit}
                        >
                          Update Stock
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardFooter>
              </Card>
              {/*Sell Stock Card*/}
              <Card className="rounded-2xl shadow-sm hover:shadow-md transition-all">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">
                    Sell Stock
                  </CardTitle>
                  <CardDescription>
                    Record outgoing stock and buyer details.
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="default">Sell Stock</Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="font-bold text-xl">
                          Sell Stock
                        </DialogTitle>
                      </DialogHeader>

                      {sellStatus.submitted && <div>{sellStatus.message}</div>}

                      <div className="grid grid-cols-2 gap-3 items-center mt-3">
                        {/* SKU */}
                        <Label className="text-right">SKU</Label>
                        <Select value={sellSku} onValueChange={setSellSku}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select SKU" />
                          </SelectTrigger>
                          <SelectContent>
                            {inventoryItems.map((item) => (
                              <SelectItem key={item.sku} value={item.sku}>
                                {item.sku}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        {/* Product Name */}
                        <Label className="text-right">Product Name</Label>
                        <Input
                          value={
                            sellSelectedItem?.itemName ||
                            sellSelectedItem?.productName ||
                            ""
                          }
                          disabled
                        />

                        {/* Current Stock */}
                        <Label className="text-right">Current Stock</Label>
                        <Input
                          value={
                            sellSelectedItem?.stock?.quantity?.toString() ||
                            sellSelectedItem?.units?.toString() ||
                            ""
                          }
                          disabled
                        />

                        {/* Sell Quantity */}
                        <Label className="text-right">Sell Quantity</Label>
                        <Input
                          type="number"
                          min="1"
                          placeholder="Enter quantity"
                          value={sellQuantity}
                          onChange={(e) => setSellQuantity(e.target.value)}
                        />

                        {/* Buyer */}
                        <Label className="text-right">Buyer</Label>
                        <Select value={sellBuyer} onValueChange={setSellBuyer}>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select buyer" />
                          </SelectTrigger>
                          <SelectContent>
                            {buyersList.map((buyer) => (
                              <SelectItem key={buyer._id} value={buyer._id}>
                                {buyer.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Buttons */}
                      <div className="flex justify-end gap-3 mt-4">
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button
                          variant="default"
                          onClick={handleSellStockSubmit}
                        >
                          Confirm Sale
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardFooter>
              </Card>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="stock-movement">
          <div className="p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10 px-2 mb-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">
                    Total stock worth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>₹0.0</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">
                    Total items
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>0 items</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">
                    Low stock Items
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>0 items</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm md:text-base">
                    Stock Movement Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-1">
                    <p className="font-medium text-xs md:text-sm">
                      Total stock sold:
                    </p>
                    <p className="text-right">120</p>
                    <p className="font-medium text-xs md:text-sm">
                      Total stock bought:
                    </p>
                    <p className="text-right">80</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-10 px-2">
              <Card>
                <CardHeader>
                  <CardTitle>Category Distribution</CardTitle>
                  <CardDescription>
                    Today's category distribution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={chartconfig}
                    className="mx-auto aspect-square max-h-[250px]"
                  >
                    <PieChart width={300} height={300}>
                      <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent hideLabel />}
                      />
                      <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                      ></Pie>
                      <ChartLegend
                        content={<ChartLegendContent nameKey="name" />}
                        className=" flex-wrap gap-2 justify-center"
                      />
                    </PieChart>
                  </ChartContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Stock Inflow</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-70 justify-center items-center flex">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={inflowData}>
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Bar
                          dataKey="units"
                          fill="#4f46e5"
                          radius={[6, 6, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
