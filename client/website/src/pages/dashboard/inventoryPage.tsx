import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import Dashboard from "@/components/dashboard";
import { IngredientsTable } from "@/components/ingredients-table";

const breadcrumItems = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Inventory",
    link: "/inventory",
  },
];

export default function InventoryPage() {
  return (
    <Dashboard breadcrumbItems={breadcrumItems}>
      <div className="flex gap-4 p-4 w-full">
        <Card className="flex-1">
          <CardHeader>
            <CardDescription>Items In Inventory</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              20
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="flex-1">
          <CardHeader>
            <CardDescription>Low Stock Items</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              5
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="flex-1">
          <CardHeader>
            <CardDescription>Out Of Stock</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              1
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="flex-1">
          <CardHeader>
            <CardDescription>Inentory Cost</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              $3,839.43
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
      <div className="px-4">
        <IngredientsTable />
      </div>
    </Dashboard>
  );
}
