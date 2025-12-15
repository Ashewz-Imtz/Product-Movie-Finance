
'use client';

import { useState, useEffect } from 'react';
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, CalendarIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { useProjects } from '@/context/ProjectContext';

export default function NewAdvancePage() {
  const { advances, projects } = useProjects();
  const [selectedPayee, setSelectedPayee] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<string>('');

  const uniquePayees = Array.from(new Set(advances.map(a => a.payee)));

  useEffect(() => {
    if (selectedPayee) {
      const advanceForPayee = advances.find(a => a.payee === selectedPayee);
      if (advanceForPayee) {
        setSelectedProject(advanceForPayee.project);
      } else {
        setSelectedProject('');
      }
    } else {
      setSelectedProject('');
    }
  }, [selectedPayee, advances]);

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-10">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/advances">
                <ArrowLeft />
              </Link>
            </Button>
            <h1 className="text-3xl font-bold">New Advance</h1>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-6">
              <div className="flex items-center mb-6">
                <div className="w-1 bg-primary h-6 mr-3"></div>
                <h2 className="text-xl font-semibold">Advance Details</h2>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="payee">Payee</Label>
                    <Select onValueChange={setSelectedPayee} value={selectedPayee}>
                      <SelectTrigger id="payee">
                        <SelectValue placeholder="Select Payee" />
                      </SelectTrigger>
                      <SelectContent>
                        {uniquePayees.map(payee => (
                           <SelectItem key={payee} value={payee}>{payee}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="project">Project</Label>
                    <Select value={selectedProject} onValueChange={setSelectedProject}>
                      <SelectTrigger id="project">
                        <SelectValue placeholder="Select Project" />
                      </SelectTrigger>
                      <SelectContent>
                        {projects.map(project => (
                          <SelectItem key={project.name} value={project.name}>{project.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="advance-date">Advance Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button variant={"outline"} className="w-full justify-start text-left font-normal" id="advance-date">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                <span>dd/mm/yyyy</span>
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" initialFocus />
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount</Label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                            <Input id="amount" placeholder="Enter Amount" type="number" className="pl-8" />
                        </div>
                    </div>
                </div>
                
                <div className="space-y-2">
                    <Label htmlFor="narration">Narration / Description</Label>
                    <Textarea id="narration" placeholder="Enter details about the advance..." />
                </div>
                
                <div className="flex justify-end gap-4 pt-4">
                  <Button variant="ghost" asChild>
                    <Link href="/advances">Cancel</Link>
                  </Button>
                  <Button type="submit">Save Advance</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
