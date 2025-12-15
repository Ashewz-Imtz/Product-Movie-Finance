
'use client';

import { useState, useMemo, useRef } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { MainHeader } from '@/components/dashboard/main-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PieChart, Upload } from 'lucide-react';
import { useProjects } from '@/context/ProjectContext';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import type { Expense } from '@/components/expenses/expenses-list';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';


const plannedBudgetMock = {
  "Summer Campaign TVC": [
    { department: "Camera Dept", allocation: 800000.00 },
    { department: "Catering", allocation: 200000.00 },
    { department: "Lighting", allocation: 500000.00 },
  ],
   "Urban Life Docu": [
    { department: "Camera Dept", allocation: 250000.00 },
    { department: "Sound", allocation: 100000.00 },
    { department: "Location", allocation: 150000.00 },
  ],
  // Add other projects as needed
};

const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

const parseCurrency = (amount: string) => {
    return parseFloat(amount.replace(/[^0-9.-]+/g, ""));
}

export default function BudgetPage() {
  const { projects, expenses } = useProjects();
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // For now, we'll just show a toast.
      // In a real app, you'd parse the file here.
      toast({
        title: "File Selected",
        description: `${file.name} is ready for processing.`,
      });
    }
  };


  const projectData = useMemo(() => {
    if (!selectedProject || !projects.find(p => p.name === selectedProject)) {
        return null;
    }

    // @ts-ignore
    const planned = plannedBudgetMock[selectedProject] || [];
    const totalPlanned = planned.reduce((acc: number, item: { allocation: number; }) => acc + item.allocation, 0);

    const actual = expenses.filter(e => e.campaign === selectedProject);

    const spendByDept = planned.map((p: { department: string, allocation: number}) => {
        const deptExpenses = actual.filter(e => e.category === p.department);
        const deptSpend = deptExpenses.reduce((acc: number, e: Expense) => acc + parseCurrency(e.amount), 0);
        return {
            department: p.department,
            planned: p.allocation,
            spent: deptSpend,
            transactionCount: deptExpenses.length,
            expenses: deptExpenses,
        }
    });

    const totalSpent = spendByDept.reduce((acc, dept) => acc + dept.spent, 0);

    return {
        planned,
        totalPlanned,
        actual,
        spendByDept,
        totalSpent
    }
  }, [selectedProject, projects, expenses]);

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
            <div className='flex items-center gap-2'>
              <Input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
              />
              <Button variant="outline" onClick={handleImportClick}>
                <Upload className='mr-2' />
                Import
              </Button>
              <div className="w-full max-w-xs">
                <Select onValueChange={setSelectedProject}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Project..." />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((project) => (
                      <SelectItem key={project.name} value={project.name}>
                        {project.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <div className='space-y-6'>
            {!selectedProject || !projectData ? (
                <Card className="flex-1">
                    <CardContent className="p-6 h-[500px] flex items-center justify-center">
                        <div className="text-center text-muted-foreground">
                            <div className="flex justify-center mb-4">
                                <div className="p-4 rounded-full bg-muted">
                                    <PieChart className="h-10 w-10" />
                                </div>
                            </div>
                            <p>Select a project to view budget breakdown</p>
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <>
                <Accordion type="multiple" defaultValue={['planned', 'actual', 'variance']} className="w-full space-y-4">
                    {/* Planned Budget */}
                    <AccordionItem value="planned" className='border-0'>
                        <Card>
                            <CardHeader className='py-3'>
                                <AccordionTrigger className='py-0 text-lg font-semibold'>
                                    Planned Budget
                                    <Badge variant="outline" className='ml-auto mr-4 text-base font-semibold'>Total: {formatCurrency(projectData.totalPlanned)}</Badge>
                                </AccordionTrigger>
                            </CardHeader>
                            <AccordionContent className='px-6 pb-6'>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>DEPARTMENT</TableHead>
                                            <TableHead className='text-right'>ALLOCATION</TableHead>
                                            <TableHead className='text-right'>% SHARE</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {projectData.planned.map((item: any) => (
                                            <TableRow key={item.department}>
                                                <TableCell className='font-medium'>{item.department}</TableCell>
                                                <TableCell className='text-right'>{formatCurrency(item.allocation)}</TableCell>
                                                <TableCell className='text-right'>{((item.allocation / projectData.totalPlanned) * 100).toFixed(1)}%</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </AccordionContent>
                        </Card>
                    </AccordionItem>
                    
                    {/* Actual Spend */}
                    <AccordionItem value="actual" className='border-0'>
                        <Card>
                            <CardHeader className='py-3'>
                                <AccordionTrigger className='py-0 text-lg font-semibold'>
                                    Actual Spend
                                    <Badge className='ml-auto mr-4 text-base font-semibold bg-green-100 text-green-800 hover:bg-green-200'>Spent: {formatCurrency(projectData.totalSpent)}</Badge>
                                </AccordionTrigger>
                            </CardHeader>
                            <AccordionContent className='px-6 pb-6'>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>DEPARTMENT</TableHead>
                                            <TableHead className='text-center'>TRANSACTIONS</TableHead>
                                            <TableHead className='text-right'>TOTAL SPENT</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {projectData.spendByDept.filter(d => d.transactionCount > 0).map((dept) => (
                                            <TableRow key={dept.department}>
                                                <TableCell className='font-medium'>{dept.department}</TableCell>
                                                <TableCell className='text-center'>{dept.transactionCount}</TableCell>
                                                <TableCell className='text-right'>{formatCurrency(dept.spent)}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </AccordionContent>
                        </Card>
                    </AccordionItem>

                    {/* Variance Analysis */}
                    <AccordionItem value="variance" className='border-0'>
                        <Card>
                            <CardHeader className='py-3'>
                                <AccordionTrigger className='py-0 text-lg font-semibold'>
                                   Variance Analysis & Details
                                   <Badge variant='outline' className='ml-auto mr-4 text-base font-semibold border-blue-500 text-blue-600 bg-blue-50'>Remaining: {formatCurrency(projectData.totalPlanned - projectData.totalSpent)}</Badge>
                                </AccordionTrigger>
                            </CardHeader>
                             <AccordionContent className='px-6 pb-6'>
                                <Accordion type='multiple' className='w-full space-y-4'>
                                    {projectData.spendByDept.map(dept => (
                                        <AccordionItem key={dept.department} value={dept.department} className='border-0'>
                                            <Card>
                                                <CardHeader className='p-3'>
                                                     <AccordionTrigger className='p-2 text-md font-semibold'>
                                                        <div className='flex flex-col items-start gap-1'>
                                                            <span>{dept.department}</span>
                                                            <span className='text-xs font-normal text-muted-foreground'>{dept.transactionCount} items</span>
                                                        </div>
                                                        <div className='ml-auto mr-4 flex items-center gap-6'>
                                                            <div className='w-48 text-left'>
                                                                <p className='text-xs text-muted-foreground'>Budget: {formatCurrency(dept.planned)}</p>
                                                                <Progress value={(dept.spent / dept.planned) * 100} className='h-2 mt-1' />
                                                            </div>
                                                            <div className='text-sm text-green-600 font-medium'>
                                                                ~ -{formatCurrency(dept.planned - dept.spent)} Left
                                                            </div>
                                                            <div className='text-right'>
                                                                <p className='text-lg font-bold'>{formatCurrency(dept.spent)}</p>
                                                                <p className='text-xs text-muted-foreground'>{dept.planned > 0 ? ((dept.spent / dept.planned) * 100).toFixed(0) : 0}% Used</p>
                                                            </div>
                                                        </div>
                                                    </AccordionTrigger>
                                                </CardHeader>
                                                <AccordionContent className='px-4 pb-4'>
                                                    {dept.expenses.length > 0 ? (
                                                        <Table>
                                                            <TableHeader>
                                                                <TableRow>
                                                                    <TableHead>Date</TableHead>
                                                                    <TableHead>Description</TableHead>
                                                                    <TableHead>Vendor</TableHead>
                                                                    <TableHead className="text-right">Amount</TableHead>
                                                                    <TableHead className="text-center">Status</TableHead>
                                                                </TableRow>
                                                            </TableHeader>
                                                            <TableBody>
                                                                {dept.expenses.map((expense: Expense) => (
                                                                    <TableRow key={expense.id}>
                                                                        <TableCell>{expense.date}</TableCell>
                                                                        <TableCell className='font-medium'>{expense.title}</TableCell>
                                                                        <TableCell>{expense.vendor}</TableCell>
                                                                        <TableCell className="text-right">{expense.amount}</TableCell>
                                                                        <TableCell className="text-center">
                                                                            <Badge variant='secondary' className='bg-purple-100 text-purple-800 border-0'>{expense.status}</Badge>
                                                                        </TableCell>
                                                                    </TableRow>
                                                                ))}
                                                            </TableBody>
                                                        </Table>
                                                    ) : (
                                                        <p className="text-sm text-muted-foreground text-center py-4">No expenses for this department.</p>
                                                    )}
                                                </AccordionContent>
                                            </Card>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </AccordionContent>
                        </Card>
                    </AccordionItem>
                </Accordion>
                </>
            )}
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

    