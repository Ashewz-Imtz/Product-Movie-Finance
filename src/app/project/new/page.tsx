
'use client';
import { useState } from "react";
import { useRouter } from 'next/navigation';
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Clapperboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { useProjects } from '@/context/ProjectContext';
import type { Project } from "@/components/dashboard/active-projects-table";
import { useToast } from "@/hooks/use-toast";

const productionTypes = ["Advertisement", "Film", "Series", "Event", "Others"];

export default function NewProjectPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { addProject } = useProjects();
  const [selectedType, setSelectedType] = useState("Advertisement");
  const [projectTitle, setProjectTitle] = useState("");

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle.trim()) {
      toast({
        title: "Project title is required.",
        variant: "destructive",
      });
      return;
    }

    const newProject: Project = {
      name: projectTitle,
      type: selectedType as Project['type'],
      spent: '$0',
      health: 'Healthy',
    };

    addProject(newProject);
    toast({
      title: "Project Created",
      description: `${projectTitle} has been added to your active projects.`,
    });
    router.push('/');
  };


  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
            <h1 className="text-xl font-semibold">Initialize Project</h1>
        </header>
        <main className="flex flex-1 items-center justify-center p-4 bg-muted/40">
          <Card className="w-full max-w-lg">
            <CardContent className="p-8 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
                <Clapperboard className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">New Project</h2>
              <p className="text-muted-foreground mb-8">
                Start tracking finances for a new production
              </p>
              <form className="text-left space-y-6" onSubmit={handleCreateProject}>
                <div className="space-y-2">
                  <Label htmlFor="project-title" className="text-xs font-semibold uppercase text-muted-foreground">Project Title</Label>
                  <Input 
                    id="project-title" 
                    placeholder="e.g. Summer Campaign 2024"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-semibold uppercase text-muted-foreground">Production Type</Label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {productionTypes.map((type) => (
                      <Button
                        key={type}
                        variant={selectedType === type ? "default" : "outline"}
                        onClick={() => setSelectedType(type)}
                        className={cn("w-full justify-center")}
                        type="button"
                      >
                        {type}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button size="lg" className="w-full bg-gray-900 text-white hover:bg-gray-800" type="submit">
                  Create Project
                </Button>
              </form>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
