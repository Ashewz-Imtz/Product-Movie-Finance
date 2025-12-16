
'use client';
import { useState, useMemo } from 'react';
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { Button } from "@/components/ui/button";
import { Plus, CreditCard, ArrowLeft } from "lucide-react";
import { ExpensesList } from "@/components/expenses/expenses-list";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Search, Filter, Settings } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useProjects } from "@/context/ProjectContext";
import type { Expense } from "@/components/expenses/expenses-list";

export default function ExpensesPage() {
  const { expenses } = useProjects();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense =>
      expense.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.campaign.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [expenses, searchQuery]);
  
  const filterExpensesByStatus = (status: Expense['status'] | 'all') => {
    const expensesToFilter = filteredExpenses;
    if (status === 'all') return expensesToFilter;
    return expensesToFilter.filter(e => e.status.toLowerCase() === status.toLowerCase());
  }

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
               <Button variant="ghost" size="icon" asChild>
                <Link href="/finance">
                  <ArrowLeft />
                </Link>
              </Button>
              <h1 className="text-2xl font-semibold">Expenses</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" disabled>
                <CreditCard className="mr-2 h-4 w-4" />
                Record Payment
              </Button>
              <Button asChild variant="outline">
                <Link href="/expenses/basic/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Basic Expense
                </Link>
              </Button>
              <Button asChild>
                <Link href="/expenses/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New
                </Link>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-lg border bg-card p-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by title, vendor, or project..."
                className="w-full rounded-lg bg-background pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="draft">Draft</TabsTrigger>
              <TabsTrigger value="submitted">To Approve</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-4">
              <ExpensesList expenses={filterExpensesByStatus('all')} />
            </TabsContent>
            <TabsContent value="draft" className="pt-4">
              <ExpensesList expenses={filterExpensesByStatus('Draft')} />
            </TabsContent>
            <TabsContent value="submitted" className="pt-4">
              <ExpensesList expenses={filterExpensesByStatus('Submitted')} />
            </TabsContent>
            <TabsContent value="approved" className="pt-4">
               <ExpensesList expenses={filterExpensesByStatus('Approved')} />
            </TabsContent>
            <TabsContent value="paid" className="pt-4">
              <p>No paid expenses.</p>
            </TabsContent>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
