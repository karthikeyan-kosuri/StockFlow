import {CartesianGrid,Legend,Line,LineChart,ResponsiveContainer,Tooltip,XAxis,YAxis,} from "recharts";
import {Card,CardContent,CardDescription,CardHeader,CardTitle,} from "../ui/card";
import { Button } from "../ui/button";
import { Download, TrendingUp } from "lucide-react";

const transactionTrendData = [
  { month: "May", sales: 45000, purchases: 32000 },
  { month: "Jun", sales: 52000, purchases: 38000 },
  { month: "Jul", sales: 48000, purchases: 35000 },
  { month: "Aug", sales: 61000, purchases: 42000 },
  { month: "Sep", sales: 58000, purchases: 40000 },
  { month: "Oct", sales: 67000, purchases: 45000 },
];

const transactionData = [
  {
    id: "TXN001",
    date: "2025-10-01",
    type: "Sale",
    item: "Laptop",
    qty: 5,
    price: 1200,
    total: 6000,
    user: "John Doe",
  },
  {
    id: "TXN002",
    date: "2025-10-02",
    type: "Purchase",
    item: "Mouse",
    qty: 50,
    price: 25,
    total: 1250,
    user: "Admin",
  },
  {
    id: "TXN003",
    date: "2025-10-03",
    type: "Sale",
    item: "Keyboard",
    qty: 10,
    price: 75,
    total: 750,
    user: "Jane Smith",
  },
  {
    id: "TXN004",
    date: "2025-10-03",
    type: "Return",
    item: "Monitor",
    qty: 2,
    price: 300,
    total: -600,
    user: "John Doe",
  },
];

export default function TransactionReport() {
  const totalSales = transactionData.filter((t) => t.type === "Sale").reduce((sum, t) => sum + t.total, 0);
  const totalPurchases = transactionData.filter((t) => t.type === "Purchase").reduce((sum, t) => sum + t.total, 0);
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Sales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              ₹{totalSales.toLocaleString()}
            </div>
            <p className="text-xs text-gray-500 mt-1">+12% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Purchases
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              ₹{totalPurchases.toLocaleString()}
            </div>
            <p className="text-xs text-gray-500 mt-1">+8% from last period</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Net Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ₹{(totalSales - totalPurchases).toLocaleString()}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Profit margin:{" "}
              {(((totalSales - totalPurchases) / totalSales) * 100).toFixed(1)}%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{transactionData.length}</div>
            <p className="text-xs text-gray-500 mt-1">This period</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Sales vs Purchases Trend</CardTitle>
          <CardDescription>
            Monthly comparison of inflow and outflow
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={transactionTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#10b981"
                strokeWidth={2}
                name="Sales"
              />
              <Line
                type="monotone"
                dataKey="purchases"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Purchases"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>Detailed log of all transactions</CardDescription>
          </div>
          <Button variant="outline" className="gap-2 flex items-center">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Transaction ID
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Type
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Item
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Quantity
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Unit Price
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Total
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    User
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {transactionData.map((txn) => (
                  <tr key={txn.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium">{txn.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {txn.date}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          txn.type === "Sale"
                            ? "bg-green-100 text-green-800"
                            : txn.type === "Purchase"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {txn.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">{txn.item}</td>
                    <td className="px-4 py-3 text-sm">{txn.qty}</td>
                    <td className="px-4 py-3 text-sm">₹{txn.price}</td>
                    <td
                      className={`px-4 py-3 text-sm font-semibold ${
                        txn.total >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      ₹{Math.abs(txn.total).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {txn.user}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            Key Highlights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">
              Highest Value Transaction
            </span>
            <span className="text-sm font-bold text-purple-600">
              ₹
              {Math.max(
                ...transactionData.map((t) => Math.abs(t.total))
              ).toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">Peak Sales Period</span>
            <span className="text-sm font-bold text-purple-600">
              October 2025
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">Net Inventory Change</span>
            <span className="text-sm font-bold text-purple-600">
              +156 units
            </span>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
