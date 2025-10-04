import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { AlertTriangle, Package } from "lucide-react";

const stockData = [
  {
    id: "ITM001",
    name: "Laptop",
    category: "Electronics",
    qty: 45,
    reorder: 20,
    price: 1200,
    location: "Warehouse A",
  },
  {
    id: "ITM002",
    name: "Mouse",
    category: "Accessories",
    qty: 15,
    reorder: 30,
    price: 25,
    location: "Warehouse B",
  },
  {
    id: "ITM003",
    name: "Keyboard",
    category: "Accessories",
    qty: 78,
    reorder: 25,
    price: 75,
    location: "Warehouse A",
  },
  {
    id: "ITM004",
    name: "Monitor",
    category: "Electronics",
    qty: 5,
    reorder: 15,
    price: 300,
    location: "Warehouse C",
  },
];
export default function StockReport() {
  const stockValueData = [
    { name: "Electronics", value: 156000 },
    { name: "Accessories", value: 45000 },
    { name: "Hardware", value: 89000 },
    { name: "Materials", value: 112000 },
  ];
  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];
  const lowStockItems = stockData.filter((item) => item.qty < item.reorder);
  const totalInventoryValue = stockData.reduce((sum, item) => sum + item.qty * item.price,0);
  
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Inventory Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              ₹{(totalInventoryValue / 1000).toFixed(0)}K
            </div>
            <p className="text-xs text-gray-500 mt-1">Current valuation</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stockData.length}</div>
            <p className="text-xs text-gray-500 mt-1">Unique products</p>
          </CardContent>
        </Card>
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-700 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Low Stock Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">
              {lowStockItems.length}
            </div>
            <p className="text-xs text-orange-600 mt-1">Below reorder level</p>
          </CardContent>
        </Card>
        <Card className="border-red-200 bg-red-50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-700">
              Out of Stock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">
              {stockData.filter((item) => item.qty === 0).length}
            </div>
            <p className="text-xs text-red-600 mt-1">
              Requires immediate action
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Stock Quantity by Category</CardTitle>
            <CardDescription>Current inventory levels</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  {
                    category: "Electronics",
                    qty: stockData
                      .filter((i) => i.category === "Electronics")
                      .reduce((s, i) => s + i.qty, 0),
                  },
                  {
                    category: "Accessories",
                    qty: stockData
                      .filter((i) => i.category === "Accessories")
                      .reduce((s, i) => s + i.qty, 0),
                  },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="qty" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inventory Value Distribution</CardTitle>
            <CardDescription>Value breakdown by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stockValueData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {stockValueData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {lowStockItems.length > 0 && (
        <Card className="border-orange-300 bg-gradient-to-r from-orange-50 to-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-800">
              <AlertTriangle className="w-5 h-5" />
              Low Stock Alerts
            </CardTitle>
            <CardDescription className="text-orange-700">
              Items below reorder threshold - immediate action required
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-white rounded-lg border border-orange-200"
                >
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-gray-600">
                        {item.category} • {item.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-orange-600">
                      {item.qty} / {item.reorder} units
                    </p>
                    <p className="text-xs text-gray-600">
                      Current / Reorder level
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-600" />
            Key Highlights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">Most Valuable Items</span>
            <span className="text-sm font-bold text-indigo-600">
              {
                stockData.sort((a, b) => b.qty * b.price - a.qty * a.price)[0]
                  .name
              }{" "}
              (₹
              {(
                stockData.sort((a, b) => b.qty * b.price - a.qty * a.price)[0]
                  .qty *
                stockData.sort((a, b) => b.qty * b.price - a.qty * a.price)[0]
                  .price
              ).toLocaleString()}
              )
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">
              Items Below Reorder Level
            </span>
            <span className="text-sm font-bold text-orange-600">
              {lowStockItems.length}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">Overstocked Items</span>
            <span className="text-sm font-bold text-indigo-600">
              {stockData.filter((item) => item.qty > item.reorder * 3).length}
            </span>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
