import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {Package,Users,ShoppingCart,DollarSign,} from "lucide-react";
import SupplierReport from "@/components/reports/supplier";
import TransactionReport from "@/components/reports/transaction";
import BuyerReport from "@/components/reports/buyer";
import StockReport from "@/components/reports/stock";

function Reports() {
  return (
    <div className="flex flex-col p-6 bg-gray-50 min-h-screen">
      <Tabs defaultValue="transaction" className="space-y-6">
        <TabsList className="gap-3">
          <TabsTrigger value="transaction" className="gap-2">
            <ShoppingCart className="w-4 h-4" />
            Transaction Reports
          </TabsTrigger>
          <TabsTrigger value="supplier" className="gap-2">
            <Package className="w-4 h-4" />
            Supplier Reports
          </TabsTrigger>
          <TabsTrigger value="buyer" className="gap-2">
            <Users className="w-4 h-4" />
            Buyer Reports
          </TabsTrigger>
          <TabsTrigger value="stock" className="gap-2">
            <DollarSign className="w-4 h-4" />
            Stock Reports
          </TabsTrigger>
        </TabsList>
        <TabsContent value="supplier" className="space-y-6">
          <SupplierReport />
        </TabsContent>
        <TabsContent value="transaction" className="space-y-6">
          <TransactionReport/>
        </TabsContent>
        <TabsContent value="buyer" className="space-y-6">
          <BuyerReport/>
        </TabsContent>
        <TabsContent value="stock" className="space-y-6">
          <StockReport/>
        </TabsContent>
      </Tabs>
    </div>
  );
}
export default Reports;
