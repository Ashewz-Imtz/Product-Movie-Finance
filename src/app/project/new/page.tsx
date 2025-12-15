
'use client';
import { useState } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Clapperboard } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const productionTypes = ["Advertisement", "Film", "Series", "Event", "Others"];

export default function NewProjectPage() {
  const [selectedType, setSelectedType] = useState("Advertisement");
  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
            <h1 className="text-xl font-semibold">Initialize Project</h1>
            <Tabs defaultValue="production" className="hidden md:block">
              <TabsList>
                <TabsTrigger value="production">Production</TabsTrigger>
                <TabsTrigger value="accounts">Accounts</TabsTrigger>
                <TabsTrigger value="approver">Approver</TabsTrigger>
                <TabsTrigger value="admin">Admin</TabsTrigger>
              </TabsList>
            </Tabs>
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
              <form className="text-left space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="project-title" className="text-xs font-semibold uppercase text-muted-foreground">Project Title</Label>
                  <Input id="project-title" placeholder="e.g. Summer Campaign 2024" />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-semibold uppercase text-muted-foreground">Production Type</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {productionTypes.map((type) => (
                      <Button
                        key={type}
                        variant={selectedType === type ? "default" : "outline"}
                        onClick={() => setSelectedType(type)}
                        className={cn("w-full justify-center", selectedType === type ? 'bg-blue-600 hover:bg-blue-700' : 'bg-white hover:bg-gray-100 text-gray-800')}
                        type="button"
                      >
                        {type}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button size="lg" className="w-full bg-gray-900 text-white hover:bg-gray-800">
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
