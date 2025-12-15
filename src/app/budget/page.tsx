'use client';

import { useState } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { MainHeader } from '@/components/dashboard/main-header';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PieChart } from 'lucide-react';

const projects = ['Summer Campaign TVC', 'Urban Life Docu'];

export default function BudgetPage() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Budget Analysis</h1>
              <p className="text-muted-foreground mt-1">
                Track planned vs actual spend
              </p>
            </div>
            <div className="w-full max-w-xs">
              <Select onValueChange={setSelectedProject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Project..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" disabled>Select Project...</SelectItem>
                  {projects.map((project) => (
                    <SelectItem key={project} value={project}>
                      {project}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Card className="flex-1">
            <CardContent className="p-6 h-[500px] flex items-center justify-center">
              {!selectedProject ? (
                <div className="text-center text-muted-foreground">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 rounded-full bg-muted">
                        <PieChart className="h-10 w-10" />
                    </div>
                  </div>
                  <p>Select a project to view budget breakdown</p>
                </div>
              ) : (
                <div>
                  <h2 className="text-xl font-semibold">Budget for {selectedProject}</h2>
                  {/* Chart and budget details will go here */}
                   <p className="text-muted-foreground mt-4">Budget breakdown coming soon.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
