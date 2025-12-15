'use client';

import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { MainHeader } from '@/components/dashboard/main-header';
import { OverviewCards, type Metric } from '@/components/dashboard/overview-cards';
import { ActiveProjectsTable, type Project } from '@/components/dashboard/active-projects-table';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { generateMockData, type MockDataOutput } from '@/ai/flows/generate-mock-data';

const initialMetrics: Metric[] = [
  {
    title: "Total Budget",
    value: "$1,250,000",
  },
  {
    title: "Actual Spend",
    value: "$750,000",
  },
  {
    title: "Pending Approvals",
    value: "$50,000",
  },
  {
    title: "Pending Payments",
    value: "$25,000",
  },
];

const initialProjects: Project[] = [
  { name: "Project Phoenix", type: "Commercial", spent: "$250,000", health: "Healthy" },
  { name: "The Serpent's Kiss", type: "Feature Film", spent: "$1,200,000", health: "Healthy" },
  { name: "Downtown Chronicles", type: "TV Series", spent: "$850,000", health: "At Risk" },
  { name: "Adrenaline Rush", type: "Commercial", spent: "$150,000", health: "Needs Attention" },
  { name: "Echoes of Tomorrow", type: "Feature Film", spent: "$3,500,000", health: "Healthy" },
];


export default function DashboardPage() {
  const [metrics, setMetrics] = useState<Metric[]>(initialMetrics);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateData = async () => {
    setIsLoading(true);
    try {
      const mockData: MockDataOutput = await generateMockData();
      // The AI might not add the icon properties, so we map them here
      setMetrics(mockData.metrics.map((m, i) => ({ ...m, Icon: initialMetrics[i].Icon, iconBg: initialMetrics[i].iconBg, iconColor: initialMetrics[i].iconColor })));
      setProjects(mockData.projects);
    } catch (error) {
      console.error("Failed to generate mock data:", error);
      // Optionally, show a toast notification to the user
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6">
          <div className="flex justify-end">
            <Button onClick={handleGenerateData} disabled={isLoading}>
              <Plus className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating...' : 'Generate Mock Data'}
            </Button>
          </div>
          <OverviewCards metrics={metrics} />
          <ActiveProjectsTable projects={projects} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
