import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { NewExpenseForm } from "@/components/expenses/new-expense-form";

export default function NewExpensePage() {
  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <NewExpenseForm />
      </SidebarInset>
    </SidebarProvider>
  );
}
