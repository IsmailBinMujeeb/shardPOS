import Dashboard from "@/components/dashboard";
import { OrdersTable, type Order } from "@/components/orders-table";

const breadcrumbItems = [
  {
    name: "Home",
    link: "/",
  },
  { name: "Orders", link: "/orders" },
];

const orders: Order[] = [
  {
    id: "TASK-001",
    itemName: "Implement User Authentication",
    orderedBy: "Sarah Chen",
    subTotal: 432,
    status: "canceled",
    createdAt: "2024-03-25",
  },
  {
    id: "TASK-002",
    itemName: "Design Dashboard UI",
    orderedBy: "Michael Torres",
    subTotal: 322,
    status: "completed",
    createdAt: "2024-03-20",
  },
  {
    id: "TASK-003",
    itemName: "API Performance Optimization",
    orderedBy: "Emma Rodriguez",
    status: "pending",
    createdAt: "2024-03-22",
    subTotal: 932,
  },
  {
    id: "TASK-004",
    itemName: "Write Unit Tests",
    orderedBy: "James Wilson",
    status: "completed",
    createdAt: "2024-03-28",
    subTotal: 328,
  },
  {
    id: "TASK-005",
    itemName: "Database Migration",
    orderedBy: "Olivia Martinez",
    status: "pending",
    createdAt: "2024-03-24",
    subTotal: 329,
  },
  {
    id: "TASK-006",
    itemName: "Update Documentation",
    orderedBy: "Lucas Anderson",
    status: "served",
    createdAt: "2024-03-30",
    subTotal: 532,
  },
  {
    id: "TASK-007",
    itemName: "Security Audit",
    orderedBy: "Sophia Taylor",
    status: "completed",

    createdAt: "2024-03-19",
    subTotal: 322,
  },
];

export default function OrdersPage() {
  return (
    <Dashboard breadcrumbItems={breadcrumbItems}>
      <OrdersTable orders={orders} />
    </Dashboard>
  );
}
