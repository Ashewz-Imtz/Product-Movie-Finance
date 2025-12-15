import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { Button } from "@/components/ui/button";
import { Plus, Upload, CreditCard } from "lucide-react";
import { ExpensesList } from "@/components/expenses/expenses-list";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Search, Filter, Settings } from "lucide-react";

export default function ExpensesPage() {
  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button variant="outline" disabled>
                <CreditCard className="mr-2 h-4 w-4" />
                Record Payment
              </Button>
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Select File
              </Button>
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Basic Expense
              </Button>
              <Link href="/expenses/new" passHref>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add New
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-lg border bg-card p-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full rounded-lg bg-background pl-8"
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
          <ExpensesList />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
