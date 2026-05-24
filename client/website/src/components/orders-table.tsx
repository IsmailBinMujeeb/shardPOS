import { CheckCircle, FileTextIcon, Disc3, XIcon } from "lucide-react";
// import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type OrderStatus = "pending" | "served" | "canceled" | "completed";
export type Order = {
  id: string;
  itemName: string;
  subTotal: number;
  orderedBy: string;
  createdAt: string;
  status: OrderStatus;
};

function getStatusBadge(status: OrderStatus) {
  switch (status) {
    case "pending":
      return (
        <Badge
          variant="outline"
          className="border-0 bg-amber-500/15 text-amber-700 hover:bg-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
        >
          Pending
        </Badge>
      );
    case "completed":
      return (
        <Badge
          variant="outline"
          className="border-0 bg-green-500/15 text-green-700 hover:bg-green-500/25 dark:bg-green-500/10 dark:text-green-400 dark:hover:bg-green-500/20"
        >
          Completed
        </Badge>
      );
    case "served":
      return (
        <Badge
          variant="outline"
          className="border-0 bg-blue-500/15 text-blue-700 hover:bg-blue-500/25 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
        >
          Served
        </Badge>
      );
    case "canceled":
      return (
        <Badge
          variant="outline"
          className="border-0 bg-red-500/15 text-red-700 hover:bg-red-500/25 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
        >
          Canceled
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

export function OrdersTable({ orders }: { orders: Order[] }) {
  const renderTaskRow = (order: Order) => {
    return (
      <TableRow key={order.id} className="hover:bg-muted/50">
        <TableCell className="h-16 px-4 font-medium">
          {order.itemName}
        </TableCell>
        <TableCell className="text-muted-foreground h-16 px-4 text-sm">
          {order.orderedBy}
        </TableCell>
        <TableCell className="text-muted-foreground h-16 px-4 text-sm">
          ${order.subTotal}
        </TableCell>
        <TableCell className="h-16 px-4">
          {getStatusBadge(order.status)}
        </TableCell>
        <TableCell className="text-muted-foreground h-16 px-4 text-sm">
          {order.createdAt}
        </TableCell>
        <TableCell className="h-16 px-4">
          <TooltipProvider>
            <div className="flex items-center gap-1">
              {order.status === "pending" && (
                <>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {}}
                      >
                        <Disc3 className="size-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Served</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {}}
                      >
                        <XIcon className="size-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Canceled</TooltipContent>
                  </Tooltip>
                </>
              )}
              {order.status === "served" && (
                <>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {}}
                      >
                        <CheckCircle className="size-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Completed</TooltipContent>
                  </Tooltip>
                </>
              )}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => {}}
                  >
                    <FileTextIcon className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>View Details</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </TableCell>
      </TableRow>
    );
  };

  return (
    <div className="p-4">
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow className="border-b hover:bg-transparent">
              <TableHead className="h-12 px-4 font-medium">Items</TableHead>
              <TableHead className="h-12 px-4 font-medium">
                Ordered By
              </TableHead>
              <TableHead className="h-12 w-30 px-4 font-medium">
                Price
              </TableHead>
              <TableHead className="h-12 w-30 px-4 font-medium">
                Status
              </TableHead>
              <TableHead className="h-12 px-4 font-medium">Date</TableHead>
              <TableHead className="h-12 w-45 px-4 font-medium">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>{orders.map(renderTaskRow)}</TableBody>
        </Table>
      </div>
    </div>
  );
}
