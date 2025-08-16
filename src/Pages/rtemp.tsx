import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function InventoryPage() {
  const [search, setSearch] = useState("")

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <Input
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button>Search</Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for sub-features */}
      <Tabs defaultValue="items" className="w-full">
        <TabsList>
          <TabsTrigger value="items">All Items</TabsTrigger>
          <TabsTrigger value="stock">Stock Operations</TabsTrigger>
          <TabsTrigger value="details">Item Details</TabsTrigger>
        </TabsList>

        <TabsContent value="items">
          <Card>
            <CardHeader>
              <CardTitle>All Items</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Example items list */}
              <ul className="space-y-2">
                <li className="p-2 border rounded">Item A — 50 in stock</li>
                <li className="p-2 border rounded">Item B — 20 in stock</li>
                <li className="p-2 border rounded">Item C — Low Stock</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stock">
          <Card>
            <CardHeader>
              <CardTitle>Stock Operations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button>Add Stock</Button>
                <Button>Sell Item</Button>
                <Button variant="outline">Transfer</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="details">
          <Card>
            <CardHeader>
              <CardTitle>Item Details</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Item:</strong> Item A</p>
              <p><strong>SKU:</strong> #12345</p>
              <p><strong>Supplier:</strong> Supplier X</p>
              <p><strong>Stock History:</strong> +50 restocked, -10 sold</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
