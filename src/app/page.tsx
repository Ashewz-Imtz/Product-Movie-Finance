import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { ActiveProjectsTable } from "@/components/dashboard/active-projects-table";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6">
          <div className="flex justify-end">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Generate Mock Data
            </Button>
          </div>
          <OverviewCards />
          <ActiveProjectsTable />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
