import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Wallet, CircleDollarSign, ClipboardCheck, Banknote } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Metric = {
  title: string;
  value: string;
  Icon: LucideIcon;
  iconBg: string;
  iconColor: string;
};

const metrics: Metric[] = [
  {
    title: "Total Budget",
    value: "$1,250,000",
    Icon: Wallet,
    iconBg: "bg-blue-100 dark:bg-blue-900/50",
    iconColor: "text-blue-500",
  },
  {
    title: "Actual Spend",
    value: "$750,000",
    Icon: CircleDollarSign,
    iconBg: "bg-emerald-100 dark:bg-emerald-900/50",
    iconColor: "text-emerald-500",
  },
  {
    title: "Pending Approvals",
    value: "$50,000",
    Icon: ClipboardCheck,
    iconBg: "bg-amber-100 dark:bg-amber-900/50",
    iconColor: "text-amber-500",
  },
  {
    title: "Pending Payments",
    value: "$25,000",
    Icon: Banknote,
    iconBg: "bg-rose-100 dark:bg-rose-900/50",
    iconColor: "text-rose-500",
  },
];

export function OverviewCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {metric.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${metric.iconBg}`}>
                <metric.Icon className={`h-5 w-5 ${metric.iconColor}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
