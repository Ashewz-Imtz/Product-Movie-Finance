
'use client';

import { useProjects } from "@/context/ProjectContext";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Banknote, Coins, Briefcase, ExternalLink, Plus } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Module = {
  title: string;
  Icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  openLink: string;
  addLink: string;
  addLabel: string;
  amount: string;
};

const parseAmount = (amount: string): number => {
    if (!amount || typeof amount !== 'string') return 0;
    return parseFloat(amount.replace(/[^0-9.-]+/g, ''));
};

const formatAmount = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

const ModuleCard = ({ module }: { module: Module }) => (
  <Card className="flex flex-col">
    <CardContent className="p-6 flex flex-col flex-1">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${module.iconBg} w-fit`}>
          <module.Icon className={`h-6 w-6 ${module.iconColor}`} />
        </div>
        <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Spent</p>
            <p className="text-2xl font-bold">{module.amount}</p>
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-2 flex-1">{module.title}</h3>
      <div className="space-y-2 mt-auto">
        <Button asChild className="w-full" variant="default">
          <Link href={module.openLink}>
            <ExternalLink className="mr-2 h-4 w-4" />
            Open
          </Link>
        </Button>
        <Button asChild className="w-full" variant="outline">
          <Link href={module.addLink}>
            <Plus className="mr-2 h-4 w-4" />
            {module.addLabel}
          </Link>
        </Button>
      </div>
    </CardContent>
  </Card>
);

export default function FinanceOperationsPage() {
  const { expenses, advances } = useProjects();

  const totalExpenses = expenses.reduce((acc, exp) => acc + parseAmount(exp.amount), 0);
  const totalAdvances = advances.reduce((acc, adv) => acc + parseAmount(adv.amount), 0);
  const totalLoans = 0; // No loan data yet

  const modules: Module[] = [
    {
      title: "Expenses",
      Icon: Banknote,
      iconBg: "bg-blue-100 dark:bg-blue-900/50",
      iconColor: "text-blue-600",
      openLink: "/expenses",
      addLink: "/expenses/new",
      addLabel: "Add New Expenses",
      amount: formatAmount(totalExpenses)
    },
    {
      title: "Advance Payments",
      Icon: Coins,
      iconBg: "bg-yellow-100 dark:bg-yellow-900/50",
      iconColor: "text-yellow-600",
      openLink: "/advances",
      addLink: "/advances/new",
      addLabel: "Add New Advance",
      amount: formatAmount(totalAdvances)
    },
    {
      title: "Loan Management",
      Icon: Briefcase,
      iconBg: "bg-purple-100 dark:bg-purple-900/50",
      iconColor: "text-purple-600",
      openLink: "/loans",
      addLink: "/loans/new",
      addLabel: "Add New Loan",
      amount: formatAmount(totalLoans)
    },
  ];

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-10">
          <div className="text-center">
            <h1 className="text-3xl font-bold">Finance Operations</h1>
            <p className="text-muted-foreground mt-2">
              Select a module below to begin your work.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto pt-6">
            {modules.map((mod) => (
              <ModuleCard key={mod.title} module={mod} />
            ))}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
