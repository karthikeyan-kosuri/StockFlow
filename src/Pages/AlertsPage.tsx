import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Alerts() {
  type LowStockItem = {
    name: string;
    stockLeft: number;
    reorderLevel: number;
  };

  const lowStockItems: LowStockItem[] = [
    { name: "Milk", stockLeft: 12, reorderLevel: 20 },
    { name: "Bread", stockLeft: 8, reorderLevel: 15 },
    { name: "Rice", stockLeft: 25, reorderLevel: 30 },
  ];
  type Alert = {
    message: string;
    status: "Pending" | "Resolved" | "In Progress";
    severity: "Critical" | "Warning" | "Info";
  };

  const alerts: Alert[] = [
    {
      message: "Milk stock critically low",
      status: "Pending",
      severity: "Critical",
    },
    {
      message: "Bread nearing reorder level",
      status: "Resolved",
      severity: "Warning",
    },
    {
      message: "Rice batch expiring soon",
      status: "In Progress",
      severity: "Info",
    },
  ];
  return (
    <div className="flex flex-col gap-3 p-4">
      <Tabs defaultValue="low-stock">
        <TabsList>
          <TabsTrigger value="low-stock" className="px-5 py-2">
            Low Stock
          </TabsTrigger>
          <TabsTrigger value="active-alerts" className="px-5 py-2">
            Active Alerts
          </TabsTrigger>
        </TabsList>

        <TabsContent value="low-stock">
          <Card>
            <CardHeader>
              <CardTitle>Low Stock Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 font-semibold border-b pb-2">
                <p>Item</p>
                <p className="text-center">Stock Left</p>
                <p className="text-right">Reorder Level</p>
              </div>

              {lowStockItems.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-3 gap-4 py-2 border-b text-sm last:border-0"
                >
                  <p>{item.name}</p>
                  <p className="text-center">{item.stockLeft}</p>
                  <p className="text-right">{item.reorderLevel}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active-alerts">
          <Card>
            <CardHeader>
              <CardTitle>Active Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {alerts.map((alert, index) => {
                const styles = {
                  Critical:
                    "font-semibold rounded-lg px-2 py-1 bg-red-700/40 border-2 border-red-700",
                  Warning:
                    "font-semibold rounded-lg px-2 py-1 bg-yellow-300/40 border-2 border-yellow-400",
                  Info: "font-semibold rounded-lg px-2 py-1 bg-blue-700/40 border-2 border-blue-900",
                };

                return (
                  <div
                    key={index}
                    className="flex justify-between items-center border-b pb-2 last:border-0"
                  >
                    <div>
                      <p className="font-medium">{alert.message}</p>
                      <p className="text-xs text-muted-foreground">
                        Status: {alert.status}
                      </p>
                    </div>
                    <span className={styles[alert.severity]}>
                      {alert.severity}
                    </span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
