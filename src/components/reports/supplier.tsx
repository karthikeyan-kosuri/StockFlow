import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Download, TrendingUp } from "lucide-react";

const supplierData = [
  {
    id: 1,
    name: "ABC Suppliers",
    contact: "abc@example.com",
    products: "Electronics",
    orders: 145,
    onTimeRate: 94,
    avgDelivery: 3.2,
    returnRate: 2.1,
    totalValue: 245000,
    monthlyPurchases: [12000, 15000, 18000, 22000, 25000, 28000],
  },
  {
    id: 2,
    name: "XYZ Corp",
    contact: "xyz@example.com",
    products: "Hardware",
    orders: 98,
    onTimeRate: 88,
    avgDelivery: 4.5,
    returnRate: 5.3,
    totalValue: 156000,
    monthlyPurchases: [10000, 11000, 13000, 14000, 16000, 18000],
  },
  {
    id: 3,
    name: "Global Traders",
    contact: "global@example.com",
    products: "Materials",
    orders: 203,
    onTimeRate: 96,
    avgDelivery: 2.8,
    returnRate: 1.5,
    totalValue: 389000,
    monthlyPurchases: [20000, 22000, 25000, 28000, 32000, 35000],
  },
];
function SupplierReport() {
  const supplierChartData = supplierData.map((s) => ({
    name: s.name,
    onTime: s.onTimeRate,
    returns: s.returnRate,
  }));

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* total suppliers */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Suppliers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{supplierData.length}</div>
          </CardContent>
        </Card>

        {/*Total Procurement*/}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Procurement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ₹
              {(
                supplierData.reduce((sum, s) => sum + s.totalValue, 0) / 1000
              ).toLocaleString("en-IN")}
              K
            </div>
          </CardContent>
        </Card>

        {/* Avg On-Time Rate */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Avg On-Time Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700">
              {(
                supplierData.reduce((sum, s) => sum + s.onTimeRate, 0) /
                supplierData.length
              ).toFixed(1)}
              %
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Avg Return Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-700">
              {(
                supplierData.reduce((sum, s) => sum + s.returnRate, 0) /
                supplierData.length
              ).toFixed(1)}
              %
            </div>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Supplier Reliability Comparison</CardTitle>
          <CardDescription>
            On-time delivery rate vs return rate by supplier
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={supplierChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="onTime" fill="#10b981" name="On-Time Rate %" />
              <Bar dataKey="returns" fill="#ef4444" name="Return Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Supplier Details</CardTitle>
            <CardDescription>
              Performance metrics and contact information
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
                    Supplier
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Contact
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Orders
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    On-Time %
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Avg Delivery
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Return Rate
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Total Value
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {supplierData.map((supplier) => (
                  <tr key={supplier.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium">
                      {supplier.name}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {supplier.contact}
                    </td>
                    <td className="px-4 py-3 text-sm">{supplier.orders}</td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`px-2 py-1 rounded ${
                          supplier.onTimeRate >= 90
                            ? "bg-green-100 text-green-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {supplier.onTimeRate}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {supplier.avgDelivery} days
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {supplier.returnRate}%
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold">
                      ₹{supplier.totalValue.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Key Highlights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">Top Performing Supplier</span>
            <span className="text-sm font-medium text-primary">
              {supplierData.sort((a, b) => b.onTimeRate - a.onTimeRate)[0].name}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">Most Delayed Deliveries</span>
            <span className="text-sm font-medium text-red-700">
              {supplierData.sort((a, b) => a.onTimeRate - b.onTimeRate)[0].name}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white rounded-lg">
            <span className="text-sm font-medium">Total Procurement Cost</span>
            <span className="text-sm font-medium text-primary">
              ₹
              {supplierData
                .reduce((sum, s) => sum + s.totalValue, 0)
                .toLocaleString("en-IN")}
            </span>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
export default SupplierReport;
