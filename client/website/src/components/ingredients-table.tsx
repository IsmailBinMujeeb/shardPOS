import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Unit = "kg" | "pcs" | "liters";

interface Product {
  sku: string;
  IngredientName: string;
  currentStock: number;
  reorderLevel: number;
  unit: Unit;
  unitPrice: number;
  status: "OK" | "LOW" | "OUT";
}

const data: Product[] = [
  {
    sku: "SKU-8472",
    IngredientName: "Wireless Mouse Pro",
    currentStock: 245,
    reorderLevel: 5,
    unit: "kg",
    status: "OK",
    unitPrice: 24.99,
  },
  {
    sku: "SKU-3391",
    IngredientName: "Ergonomic Keyboard",
    currentStock: 89,
    reorderLevel: 5,
    unit: "liters",
    status: "OUT",
    unitPrice: 79.99,
  },
  {
    sku: "SKU-7156",
    IngredientName: "Office Chair Deluxe",
    currentStock: 12,
    reorderLevel: 5,
    unit: "pcs",
    status: "LOW",
    unitPrice: 299.99,
  },
  {
    sku: "SKU-9204",
    IngredientName: "USB-C Hub Adapter",
    currentStock: 456,
    reorderLevel: 5,
    unit: "kg",
    status: "OK",
    unitPrice: 34.5,
  },
  {
    sku: "SKU-1638",
    IngredientName: "Standing Desk Frame",
    currentStock: 5,
    reorderLevel: 5,
    unit: "liters",
    status: "OUT",
    unitPrice: 449.0,
  },
  {
    sku: "SKU-5529",
    IngredientName: "Laptop Stand Aluminum",
    currentStock: 178,
    reorderLevel: 5,
    unit: "pcs",
    status: "LOW",
    unitPrice: 45.99,
  },
  {
    sku: "SKU-4817",
    IngredientName: "Mechanical Keyboard RGB",
    currentStock: 0,
    reorderLevel: 5,
    unit: "kg",
    status: "OK",
    unitPrice: 129.99,
  },
];

function getStatusBadge(status: Product["status"]) {
  switch (status) {
    case "OK":
      return (
        <Badge
          variant="outline"
          className="border-0 bg-green-500/15 text-green-700 hover:bg-green-500/25 dark:bg-green-500/10 dark:text-green-400 dark:hover:bg-green-500/20"
        >
          OK
        </Badge>
      );
    case "OUT":
      return (
        <Badge
          variant="outline"
          className="border-0 bg-red-500/15 text-red-700 hover:bg-red-500/25 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20"
        >
          OUT
        </Badge>
      );
    default:
      return (
        <Badge
          variant="outline"
          className="border-0 bg-amber-500/15 text-amber-700 hover:bg-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
        >
          LOW
        </Badge>
      );
  }
}

export function IngredientsTable() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-b hover:bg-transparent">
              <TableHead className="h-12 px-4 font-medium">SKU</TableHead>
              <TableHead className="h-12 px-4 font-medium">
                Ingredient Name
              </TableHead>
              <TableHead className="h-12 px-4 font-medium">Stock</TableHead>
              <TableHead className="h-12 px-4 font-medium">
                Alert Level
              </TableHead>
              <TableHead className="h-12 px-4 font-medium">Status</TableHead>
              <TableHead className="h-12 px-4 text-right font-medium">
                Unit Price
              </TableHead>
              <TableHead className="h-12 px-4 text-right font-medium">
                Net Sale
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length > 0 ? (
              data.map((item) => (
                <TableRow key={item.sku} className="hover:bg-muted/50">
                  <TableCell className="h-14 px-4 font-mono text-sm font-medium">
                    {item.sku}
                  </TableCell>
                  <TableCell className="h-14 px-4 font-medium">
                    {item.IngredientName}
                  </TableCell>
                  <TableCell className="h-14 px-4">
                    {item.currentStock}
                  </TableCell>
                  <TableCell className="h-14 px-4 text-sm text-muted-foreground">
                    {item.reorderLevel}
                  </TableCell>
                  <TableCell className="h-14 px-4 text-sm text-muted-foreground">
                    {getStatusBadge(item.status)}
                  </TableCell>
                  <TableCell className="h-14 px-4 text-right font-mono text-sm font-semibold">
                    ${item.unitPrice}
                  </TableCell>
                  <TableCell className="h-14 px-4 text-right text-sm text-muted-foreground">
                    <Button>Edit</Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-24 text-center text-muted-foreground"
                >
                  No products found matching the selected filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
