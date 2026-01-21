import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { columns } from "../components/Stockcolumn";
import { DataTable } from "../components/data-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Combobox } from "@/components/combobox";
import stockData from "@/Data/stockdata";
import categories from "@/Data/categorydata";
import { PopoverUnits } from "@/components/units_selection";
import suppliers from "@/Data/supplierdata";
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

export default function Inventory() {
  const supplieroptions = suppliers.map((s) => ({
    value: s.id,
    label: s.name,
  }));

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
              <DataTable columns={columns} data={stockData} />
            </div>
          </div>
        </TabsContent>

        {/* Stock operations tab */}
        <TabsContent value="stock-operations">
          <div className="flex flex-col lg:flex-row gap-4 md:gap-10 p-4">
            {/* Add Stock Card */}
            <Card className="w-full lg:max-w-md">
              <CardHeader>
                <CardTitle className="text-2xl md:text-3xl font-bold">
                  Add Stock
                </CardTitle>
                <CardDescription>
                  Add new stock items or update inventory.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Label htmlFor="productname">Product Name</Label>
                    <Input
                      id="productname"
                      placeholder="Enter Product Name"
                      required
                    />

                    <Label>Category</Label>
                    <Combobox
                      options={categories}
                      placeholder="Select category..."
                    />

                    <Label htmlFor="sku">SKU/BARCODE</Label>
                    <Input
                      id="sku"
                      type="text"
                      placeholder="Enter SKU"
                      required
                    />

                    <Label htmlFor="description">Description</Label>
                    <Input
                      id="description"
                      type="text"
                      placeholder="Enter description"
                    />

                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                      id="quantity"
                      type="number"
                      placeholder="Enter Quantity"
                      required
                    />

                    <Label htmlFor="units">Units</Label>
                    <PopoverUnits />

                    <Label htmlFor="costprice">Cost Price</Label>
                    <Input
                      id="costprice"
                      type="number"
                      placeholder="Enter Cost Price"
                      required
                    />

                    <Label htmlFor="sellingprice">Selling Price</Label>
                    <Input
                      id="sellingprice"
                      type="number"
                      placeholder="Enter Selling Price"
                      required
                    />

                    <Label htmlFor="supplierId">Supplier</Label>
                    <Combobox
                      options={supplieroptions}
                      placeholder="Select supplier..."
                    />

                    <Label htmlFor="minthreshold">Min Threshold</Label>
                    <Input
                      id="minthreshold"
                      type="number"
                      placeholder="Enter threshold"
                    />
                  </div>
                </form>
              </CardContent>
              <CardFooter>
                <Button variant="outline">Add Stock</Button>
              </CardFooter>
            </Card>

            {/* Sell Stock Card */}
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle className="text-3xl font-bold">Sell Stock</CardTitle>
                <CardDescription>
                  Record outgoing stock and buyer details.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Label htmlFor="sell-productname">Product Name</Label>
                  <Input
                    id="sell-productname"
                    placeholder="Enter Product Name"
                    required
                  />

                  <Label>Category</Label>
                  <Combobox
                    options={categories}
                    placeholder="Select category..."
                  />

                  <Label htmlFor="sell-sku">SKU/BARCODE</Label>
                  <Input
                    id="sell-sku"
                    type="text"
                    placeholder="Enter SKU"
                    required
                  />

                  <Label htmlFor="sell-quantity">Quantity</Label>
                  <Input
                    id="sell-quantity"
                    type="number"
                    placeholder="Enter Quantity"
                    required
                  />

                  <Label htmlFor="buyerid">Buyer</Label>
                  <Combobox
                    options={supplieroptions}
                    placeholder="Select buyer..."
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline">Sell Stock</Button>
              </CardFooter>
            </Card>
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
