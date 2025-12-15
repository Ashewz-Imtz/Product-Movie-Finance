
'use client';

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus } from 'lucide-react';
import { useProjects } from '@/context/ProjectContext';
import type { Project } from '@/components/dashboard/active-projects-table';
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const productionTypes = ["Advertisement", "Film", "Series", "Event", "Others"];

export function QuickAddProjectDialog() {
    const [open, setOpen] = useState(false);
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
        spent: '₹0.00',
        health: 100,
        };

        addProject(newProject);
        toast({
        title: "Project Created",
        description: `${projectTitle} has been added to your active projects.`,
        });
        setProjectTitle('');
        setSelectedType("Advertisement");
        setOpen(false);
  };


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Project</DialogTitle>
        </DialogHeader>
        <form className="space-y-6" onSubmit={handleCreateProject}>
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
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="ghost">Cancel</Button>
                </DialogClose>
                <Button type="submit">Create Project</Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
