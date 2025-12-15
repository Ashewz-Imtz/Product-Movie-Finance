import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { NewExpenseForm } from "@/components/expenses/new-expense-form";

export default function NewExpensePage() {
  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6">
          <NewExpenseForm />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}