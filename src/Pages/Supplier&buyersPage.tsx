import { Combobox } from "@/components/combobox";
import { DataTable } from "@/components/data-table";
import { sbColumns, type SupplierBuyer } from "@/components/s&bcolumn";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TabsList, Tabs, TabsContent, TabsTrigger } from "@/components/ui/tabs";

export default function SupplierPage() {
  const sbData: SupplierBuyer[] = [
    {
      name: "ABC Traders",
      type: "Supplier",
      contact: "abc@mail.com",
      company: "ABC Pvt Ltd",
      location: "Mumbai",
    },
    {
      name: "XYZ Stores",
      type: "Buyer",
      contact: "xyz@mail.com",
      company: "XYZ Retail",
      location: "Delhi",
    },
    {
      name: "FreshFoods Ltd",
      type: "Supplier",
      contact: "fresh@mail.com",
      company: "FreshFoods",
      location: "Bangalore",
    },
  ];

  return (
    <div className="flex w-full max-w-full flex-col">
      <Tabs defaultValue="view">
        <TabsList className="gap-2 m-2">
          <TabsTrigger value="view" className="px-5 py-2">
            View Suppliers & Buyers
          </TabsTrigger>
          <TabsTrigger value="operations" className="px-5 py-2">
            Add supplier/buyer
          </TabsTrigger>
        </TabsList>
        <TabsContent value="view">
          <div className="flex px-3 flex-row gap-3 w-full">
            <div className="flex-1">
              <DataTable columns={sbColumns} data={sbData} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="operations">
          <div className="flex px-3 flex-row gap-3">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Add Supplier / Buyer</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <Label className="block text-sm font-medium">Name</Label>
                      <Input
                        type="text"
                        placeholder="Enter name"
                        className="mt-1 w-full rounded border px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 space-x-3">
                      <Combobox
                        options={[
                          { value: "supplier", label: "Supplier" },
                          { value: "buyer", label: "Buyer" },
                        ]}
                        placeholder="Select Type"
                        onChange={(val) => console.log("Selected:", val)}
                      />

                      <Combobox
                        options={[
                          { value: "raw", label: "Raw Materials" },
                          { value: "finished", label: "Finished Goods" },
                          { value: "logistics", label: "Logistics" },
                        ]}
                        placeholder="Select Supplier Category"
                      />
                    </div>

                    <div className="flex flex-col space-y-3">
                      <Label>
                        Contact
                      </Label>
                      <Input
                        type="text"
                        placeholder="Enter email / phone"
                      />
                    </div>
                    <div className="flex flex-col space-y-3">
                      <Label htmlFor="location">Location</Label>
                      <Input type="text" placeholder="Enter Address"/>
                    </div>

                    <button
                      type="submit"
                      className="rounded bg-black text-white px-4 py-2 text-sm font-semibold"
                    >
                      Add
                    </button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
