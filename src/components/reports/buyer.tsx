import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Download, Users} from "lucide-react";

const buyerData = [
  {
    id: 1,
    name: "Tech Solutions Inc",
    contact: "tech@solutions.com",
    orders: 45,
    totalQty: 230,
    revenue: 125000,
    avgOrder: 2777,
    returnRate: 1.2,
    category: "Electronics",
  },
  {
    id: 2,
    name: "Office Supplies Co",
    contact: "office@supplies.com",
    orders: 67,
    totalQty: 890,
    revenue: 89000,
    avgOrder: 1328,
    returnRate: 3.5,
    category: "Office Equipment",
  },
  {
    id: 3,
    name: "Retail Partners LLC",
    contact: "retail@partners.com",
    orders: 123,
    totalQty: 1450,
    revenue: 245000,
    avgOrder: 1991,
    returnRate: 2.1,
    category: "Mixed",
  },
];
const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function BuyerReport(){
    
    return(
        <>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Active Buyers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{buyerData.length}</div>
                <p className="text-xs text-gray-500 mt-1">This period</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Total Revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  ₹
                  {(
                    buyerData.reduce((sum, b) => sum + b.revenue, 0) / 1000
                  ).toFixed(0)}
                  K
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  +15% from last period
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Avg Order Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  ₹
                  {(
                    buyerData.reduce((sum, b) => sum + b.avgOrder, 0) /
                    buyerData.length
                  ).toFixed(0)}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  Total Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {buyerData.reduce((sum, b) => sum + b.orders, 0)}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue by Buyer</CardTitle>
                <CardDescription>
                  Top contributors to total revenue
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={buyerData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={150} />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Order Frequency</CardTitle>
                <CardDescription>Number of orders by buyer</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={buyerData}
                      dataKey="orders"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {buyerData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Buyer Details</CardTitle>
                <CardDescription>
                  Purchase history and performance metrics
                </CardDescription>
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
                        Buyer Name
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Contact
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Orders
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Total Qty
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Revenue
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Avg Order
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                        Return Rate
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {buyerData.map((buyer) => (
                      <tr key={buyer.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm font-medium">
                          {buyer.name}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {buyer.contact}
                        </td>
                        <td className="px-4 py-3 text-sm">{buyer.orders}</td>
                        <td className="px-4 py-3 text-sm">{buyer.totalQty}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-green-600">
                          ₹{buyer.revenue.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          ₹{buyer.avgOrder.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <span
                            className={`px-2 py-1 rounded ${
                              buyer.returnRate <= 2
                                ? "bg-green-100 text-green-800"
                                : "bg-orange-100 text-orange-800"
                            }`}
                          >
                            {buyer.returnRate}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Key Highlights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                <span className="text-sm font-medium">
                  Top Buyer by Revenue
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {buyerData.sort((a, b) => b.revenue - a.revenue)[0].name}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                <span className="text-sm font-medium">Most Repeat Orders</span>
                <span className="text-sm font-bold text-blue-600">
                  {buyerData.sort((a, b) => b.orders - a.orders)[0].name}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                <span className="text-sm font-medium">Total Active Buyers</span>
                <span className="text-sm font-bold text-blue-600">
                  {buyerData.length}
                </span>
              </div>
            </CardContent>
          </Card>
          </>
    )
}