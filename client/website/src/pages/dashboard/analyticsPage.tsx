import {
  Card,
  CardHeader,
  CardDescription,
  CardAction,
  CardTitle,
} from "@/components/ui/card";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Dashboard from "@/components/dashboard";
import { RevenueChart } from "@/components/revenue-chart";
import { OrderCancellationChart } from "@/components/order-cancellation-chart";
import { TopMenuItems } from "@/components/top-menu-items";

const breadcrumItems = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Overview",
    link: "/overview",
  },
];

export default function AnalyticsPage() {
  return (
    <Dashboard breadcrumbItems={breadcrumItems}>
      <div className="flex gap-4 p-4 w-full">
        <Card className="flex-1">
          <CardHeader>
            <CardDescription>Total Revenue</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              $1,250.00
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <TrendingUp />
                +12.5%
              </Badge>
            </CardAction>
          </CardHeader>
        </Card>
        <Card className="flex-1">
          <CardHeader>
            <CardDescription>Orders Today</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              1,234
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <TrendingDown />
                -20%
              </Badge>
            </CardAction>
          </CardHeader>
        </Card>
        <Card className="flex-1">
          <CardHeader>
            <CardDescription>Completion %</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              45,678
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <TrendingUp />
                +12.5%
              </Badge>
            </CardAction>
          </CardHeader>
        </Card>
        <Card className="flex-1">
          <CardHeader>
            <CardDescription>Completion %</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              4.5%
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <TrendingUp />
                +4.5%
              </Badge>
            </CardAction>
          </CardHeader>
        </Card>
      </div>
      <div className="px-4">
        <RevenueChart />
      </div>
      <div className="p-4 flex gap-4 flex-col lg:flex-row">
        <div className="w-lg">
          <OrderCancellationChart />
        </div>
        <div className="flex-1">
          <TopMenuItems />
        </div>
      </div>
    </Dashboard>
  );
}
