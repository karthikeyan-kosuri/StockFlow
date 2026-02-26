import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  type ChartConfig,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  Package,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Users,
  ShoppingCart,
} from "lucide-react";
import { fetchInventoryItems } from "@/Data/stockdata";
import chartData from "@/Data/Chartdata";
import inflowData from "@/Data/stockinflowdata";
import suppliers from "@/Data/supplierdata";
import { useEffect, useState } from "react";

const chartConfig = {
  Dairy: { label: "Dairy", color: "hsl(var(--chart-1))" },
  Bakery: { label: "Bakery", color: "hsl(var(--chart-2))" },
  Grains: { label: "Grains", color: "hsl(var(--chart-3))" },
  Grocery: { label: "Grocery", color: "hsl(var(--chart-4))" },
  Beverages: { label: "Beverages", color: "hsl(var(--chart-5))" },
  Condiments: { label: "Condiments", color: "hsl(var(--chart-6))" },
  Snacks: { label: "Snacks", color: "hsl(var(--chart-7))" },
  Personal_Care: { label: "Personal Care", color: "hsl(var(--chart-8))" },
} satisfies ChartConfig;

export default function HomePage() {
  const [inventoryData, setInventoryData] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchInventoryItems();
      setInventoryData(data);
    };
    loadData();
  }, []);

  // Calculate metrics
  const totalProducts = inventoryData.length;
  const totalValue = inventoryData.reduce(
    (sum, item) => sum + Number(item.stock?.quantity || 0),
    0,
  );
  const lowStockItems = inventoryData.filter(
    (item) =>
      Number(item.stock?.quantity || 0) <= Number(item.stock?.minLevel || 0),
  ).length;
  const totalSuppliers = suppliers.length;

  return (
    <div className="w-full p-4 md:p-6 space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm md:text-base">
          Welcome back! Here's your inventory overview.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Products
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">Items in inventory</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Quantity</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalValue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Inventory quantity</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Low Stock Alerts
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockItems}</div>
            <p className="text-xs text-muted-foreground">
              Items below threshold
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Suppliers
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSuppliers}</div>
            <p className="text-xs text-muted-foreground">Supplier partners</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Stock by Category</CardTitle>
            <CardDescription>
              Distribution of products across categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square max-h-[250px] md:max-h-[300px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  strokeWidth={5}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Stock Inflow Trend</CardTitle>
            <CardDescription>Units received over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig}>
              <LineChart data={inflowData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="units"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities & Quick Actions */}
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Low Stock Alerts</CardTitle>
            <CardDescription>Products that need restocking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-64 overflow-y-auto">
              {inventoryData
                .filter(
                  (item) =>
                    Number(item.stock?.quantity || 0) <=
                    Number(item.stock?.minLevel || 0),
                )
                .slice(0, 5)
                .map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{item.itemName}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.category}
                      </p>
                    </div>
                    <div className="text-right ml-2">
                      <p className="font-medium">
                        {item.stock?.quantity || 0} units
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Min: {item.stock?.minLevel || 0}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
              <button className="flex items-center gap-2 p-3 rounded-lg border hover:bg-accent transition-colors text-sm">
                <ShoppingCart className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">Add New Product</span>
              </button>
              <button className="flex items-center gap-2 p-3 rounded-lg border hover:bg-accent transition-colors text-sm">
                <TrendingUp className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">Generate Report</span>
              </button>
              <button className="flex items-center gap-2 p-3 rounded-lg border hover:bg-accent transition-colors text-sm">
                <ShoppingCart className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">Manage Suppliers</span>
              </button>
              <button className="flex items-center gap-2 p-3 rounded-lg border hover:bg-accent transition-colors text-sm">
                <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                <span className="truncate">View Alerts</span>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
