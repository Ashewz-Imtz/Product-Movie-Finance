
'use client';

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { Button } from "@/components/ui/button";
import { Plus, Landmark, Banknote, TrendingDown } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useProjects } from "@/context/ProjectContext";

const cashBalances = [
    {
        type: "CASH IN HAND",
        title: "Main Office Cash",
        balance: "₹50,000.00",
        Icon: Landmark
    },
    {
        type: "PETTY CASH",
        title: "Production Float (PM)",
        balance: "₹15,000.00",
        Icon: Banknote
    }
]

export default function CashBankPage() {
  const { expenses } = useProjects();
  const recentExpenses = expenses.slice(0, 5); // Get the 5 most recent expenses

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-10">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Cash Management</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cashBalances.map(item => (
                    <Card key={item.title} className="bg-card-foreground text-background">
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-muted">{item.type}</span>
                                <item.Icon className="h-6 w-6 text-muted" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                            <p className="text-sm text-muted mb-4">Available Balance</p>
                            <p className="text-4xl font-bold">{item.balance}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
            
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <TrendingDown className="h-5 w-5 text-destructive" />
                        <CardTitle>Recent Cash Outflows</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Payee</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentExpenses.length > 0 ? (
                                recentExpenses.map(expense => (
                                    <TableRow key={expense.id}>
                                        <TableCell>{expense.date}</TableCell>
                                        <TableCell className="font-medium">{expense.title}</TableCell>
                                        <TableCell>{expense.vendor}</TableCell>
                                        <TableCell className="text-right">{expense.amount}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center text-muted-foreground py-12">
                                        No cash expenses recorded yet.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
