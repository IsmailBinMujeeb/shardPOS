import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type VegNonVeg = "veg" | "non-veg";

interface Product {
  sku: string;
  productName: string;
  stockLevel: number;
  category: string;
  veg_nonveg: VegNonVeg;
  unitPrice: string;
  sale: number;
}

const data: Product[] = [
  {
    sku: "SKU-8472",
    productName: "Wireless Mouse Pro",
    stockLevel: 245,
    category: "Pizza",
    veg_nonveg: "veg",
    unitPrice: "$24.99",
    sale: 324,
  },
  {
    sku: "SKU-3391",
    productName: "Ergonomic Keyboard",
    stockLevel: 89,
    category: "Pizza",
    veg_nonveg: "veg",
    unitPrice: "$79.99",
    sale: 321,
  },
  {
    sku: "SKU-7156",
    productName: "Office Chair Deluxe",
    stockLevel: 12,
    category: "Khaliya",
    veg_nonveg: "non-veg",
    unitPrice: "$299.99",
    sale: 314,
  },
  {
    sku: "SKU-9204",
    productName: "USB-C Hub Adapter",
    stockLevel: 456,
    category: "Biryani",
    veg_nonveg: "veg",
    unitPrice: "$34.50",
    sale: 289,
  },
  {
    sku: "SKU-1638",
    productName: "Standing Desk Frame",
    stockLevel: 5,
    category: "Khaliya",
    veg_nonveg: "non-veg",
    unitPrice: "$449.00",
    sale: 256,
  },
  {
    sku: "SKU-5529",
    productName: "Laptop Stand Aluminum",
    stockLevel: 178,
    category: "Biryani",
    veg_nonveg: "veg",
    unitPrice: "$45.99",
    sale: 221,
  },
  {
    sku: "SKU-4817",
    productName: "Mechanical Keyboard RGB",
    stockLevel: 0,
    category: "Pizza",
    veg_nonveg: "veg",
    unitPrice: "$129.99",
    sale: 192,
  },
];

function getStatusBadge(veg_nonveg: VegNonVeg) {
  switch (veg_nonveg) {
    case "veg":
      return (
        <Badge
          variant="outline"
          className="border-0 bg-green-500/15 text-green-700 hover:bg-green-500/25 dark:bg-green-500/10 dark:text-green-400 dark:hover:bg-green-500/20"
        >
          Veg
        </Badge>
      );
    case "non-veg":
      return (
        <Badge
          variant="outline"
          className="border-0 bg-red-500/15 text-red-700 hover:bg-red-500/25 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20"
        >
          Non Veg
        </Badge>
      );
    default:
      return null;
  }
}

export function TopMenuItems() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-b hover:bg-transparent">
              <TableHead className="h-12 px-4 font-medium">SKU</TableHead>
              <TableHead className="h-12 px-4 font-medium">
                Product Name
              </TableHead>
              <TableHead className="h-12 px-4 font-medium">Category</TableHead>
              <TableHead className="h-12 px-4 font-medium">
                Veg/Non Veg
              </TableHead>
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
                    {item.productName}
                  </TableCell>
                  <TableCell className="h-14 px-4 text-sm text-muted-foreground">
                    {item.category}
                  </TableCell>
                  <TableCell className="h-14 px-4">
                    {getStatusBadge(item.veg_nonveg)}
                  </TableCell>
                  <TableCell className="h-14 px-4 text-right font-mono text-sm font-semibold">
                    {item.unitPrice}
                  </TableCell>
                  <TableCell className="h-14 px-4 text-right text-sm text-muted-foreground">
                    {item.sale}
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
