
'use client';

import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { MainHeader } from '@/components/dashboard/main-header';
import { OverviewCards, type Metric } from '@/components/dashboard/overview-cards';
import { ActiveProjectsTable } from '@/components/dashboard/active-projects-table';
import { useProjects } from '@/context/ProjectContext';

export default function DashboardPage() {
  const { projects, metrics } = useProjects();

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6">
          <OverviewCards metrics={metrics} />
          <ActiveProjectsTable projects={projects} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
