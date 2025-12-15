
'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Wallet, CircleDollarSign, AlertCircle, CircleFadingPlus } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Metric = {
  title: string;
  value: string;
  Icon: LucideIcon;
  iconBg: string;
  iconColor: string;
};

const iconMap: Record<string, LucideIcon> = {
    "Total Budget": Wallet,
    "Actual Spend": CircleDollarSign,
    "Pending Approval": AlertCircle,
    "Pending Payment": CircleFadingPlus,
};

const iconStyleMap: Record<string, {iconBg: string, iconColor: string}> = {
    "Total Budget": { iconBg: "bg-blue-100 dark:bg-blue-900/50", iconColor: "text-blue-500" },
    "Actual Spend": { iconBg: "bg-emerald-100 dark:bg-emerald-900/50", iconColor: "text-emerald-500" },
    "Pending Approval": { iconBg: "bg-yellow-100 dark:bg-yellow-900/50", iconColor: "text-yellow-500" },
    "Pending Payment": { iconBg: "bg-purple-100 dark:bg-purple-900/50", iconColor: "text-purple-500" },
};


export function OverviewCards({ metrics }: { metrics: Omit<Metric, 'Icon' | 'iconBg' | 'iconColor'>[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = iconMap[metric.title] || Wallet;
        const { iconBg, iconColor } = iconStyleMap[metric.title] || iconStyleMap["Total Budget"];
        return (
            <Card key={metric.title} className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${iconBg}`}>
                    <Icon className={`h-5 w-5 ${iconColor}`} />
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
            </CardContent>
            </Card>
        )
      })}
    </div>
  );
}
