import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function Reports() {
  return (
    <div className="flex p-4">
      <Tabs defaultValue="transaction">
        <TabsList className="gap-2">
          <TabsTrigger value="transaction" className="px-5 py-2">Transaction reports</TabsTrigger>
          <TabsTrigger value="supplier"className="px-5 py-2">Supplier reports</TabsTrigger>
          <TabsTrigger value="buyer"className="px-5 py-2">Buyer reports</TabsTrigger>
          <TabsTrigger value="stock"className="px-5 py-2">Stock reports</TabsTrigger>
        </TabsList>
        <TabsContent value="transaction"></TabsContent>
      </Tabs>
    </div>
  );
}
export default Reports;
