
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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
import { useProjects } from '@/context/ProjectContext';
import { useToast } from '@/hooks/use-toast';
import type { Loan } from '@/context/ProjectContext';
import { format } from 'date-fns';

export default function NewLoanPage() {
  const { addLoan } = useProjects();
  const router = useRouter();
  const { toast } = useToast();

  const [lender, setLender] = useState('');
  const [date, setDate] = useState<Date | undefined>();
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lender || !date || !amount) {
        toast({
            title: "Missing Fields",
            description: "Please fill out all required fields.",
            variant: "destructive"
        });
        return;
    }

    const newLoan: Loan = {
        id: `loan-${Date.now()}`,
        lender,
        amount: `₹${parseFloat(amount).toLocaleString('en-IN')}`,
        date: format(date, 'yyyy-MM-dd'),
        status: 'Active',
    }

    addLoan(newLoan);

    toast({
        title: "Loan Created",
        description: "The new loan has been added to the list.",
    });

    router.push('/loans');
  }

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-10">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/loans">
                <ArrowLeft />
              </Link>
            </Button>
            <h1 className="text-3xl font-bold">New Loan</h1>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-6">
              <div className="flex items-center mb-6">
                <div className="w-1 bg-primary h-6 mr-3"></div>
                <h2 className="text-xl font-semibold">Loan Details</h2>
              </div>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="lender">Lender Name</Label>
                    <Input id="lender" placeholder="Enter lender's name" value={lender} onChange={(e) => setLender(e.target.value)} />
                  </div>
                   <div className="space-y-2">
                        <Label htmlFor="loan-date">Loan Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                            <Button variant={"outline"} className="w-full justify-start text-left font-normal" id="loan-date">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "dd/MM/yyyy") : <span>dd/mm/yyyy</span>}
                            </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                            <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount</Label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                            <Input id="amount" placeholder="Enter Amount" type="number" className="pl-8" value={amount} onChange={(e) => setAmount(e.target.value)} />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="status">Status</Label>
                        <Select defaultValue="Active" disabled>
                            <SelectTrigger id="status">
                                <SelectValue placeholder="Select Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Active">Active</SelectItem>
                                <SelectItem value="Paid">Paid</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                
                <div className="flex justify-end gap-4 pt-4">
                  <Button variant="ghost" asChild>
                    <Link href="/loans">Cancel</Link>
                  </Button>
                  <Button type="submit">Save Loan</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
