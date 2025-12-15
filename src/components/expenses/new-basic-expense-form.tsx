
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CalendarIcon } from "lucide-react";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { RecordPaymentDialog } from "./record-payment-dialog";
import { useProjects } from "@/context/ProjectContext";
import { QuickAddVendorDialog } from "./quick-add-vendor-dialog";
import { QuickAddProjectDialog } from "./quick-add-project-dialog";
import type { Expense } from '../expenses/expenses-list';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';


const FormSectionCard = ({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) => (
  <Card className={className}>
    <CardContent className="p-4 space-y-4">
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      {children}
    </CardContent>
  </Card>
);

export function NewBasicExpenseForm() {
  const { projects, vendors, addExpense } = useProjects();
  const router = useRouter();
  const { toast } = useToast();

  const [billNo, setBillNo] = useState('');
  const [billDate, setBillDate] = useState<Date>();
  const [vendor, setVendor] = useState('');
  const [project, setProject] = useState('');
  const [expenseHead, setExpenseHead] = useState('');
  const [narration, setNarration] = useState('');
  const [totalAmount, setTotalAmount] = useState('');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!billDate || !vendor || !project || !expenseHead || !totalAmount) {
        toast({
            title: "Missing Fields",
            description: "Please fill out all required fields.",
            variant: "destructive"
        });
        return;
    }

    const newExpense: Expense = {
        id: `exp-${Date.now()}`,
        payType: 'OFFICE PAY',
        title: narration || expenseHead,
        vendor,
        campaign: project,
        amount: `₹${parseFloat(totalAmount).toLocaleString('en-IN')}`,
        status: 'Draft',
        category: expenseHead,
        date: format(billDate, 'yyyy-MM-dd'),
    }

    addExpense(newExpense);

    toast({
        title: "Expense Created",
        description: "The new expense has been added to the list.",
    });

    router.push('/expenses');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/expenses">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-2xl font-semibold">Create New Basic Expense</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormSectionCard title="DOCUMENT INFO">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="bill-no">BILL NO.</Label>
                    <Input id="bill-no" value={billNo} onChange={e => setBillNo(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="bill-date">BILL DATE *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant={"outline"} className="w-full justify-start text-left font-normal" id="bill-date">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                           {billDate ? format(billDate, "dd/MM/yyyy") : <span>dd/mm/yyyy</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={billDate} onSelect={setBillDate} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="due-date">DUE DATE</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant={"outline"} className="w-full justify-start text-left font-normal" id="due-date" disabled>
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          <span>dd/mm/yyyy</span>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="voucher-type">VOUCHER TYPE</Label>
                    <Select disabled>
                      <SelectTrigger id="voucher-type">
                        <SelectValue placeholder="No Vouchers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="no-vouchers">No Vouchers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </FormSectionCard>

              <FormSectionCard title="VENDOR INFO">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="vendor-gst">VENDOR GST</Label>
                    <Input id="vendor-gst" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="vendor">VENDOR *</Label>
                      <div className="flex items-center gap-2">
                        <Select value={vendor} onValueChange={setVendor}>
                          <SelectTrigger id="vendor">
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                          <SelectContent>
                            {vendors.map(v => (
                              <SelectItem key={v.name} value={v.name}>{v.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <QuickAddVendorDialog />
                      </div>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="project">PROJECT *</Label>
                      <div className="flex items-center gap-2">
                        <Select value={project} onValueChange={setProject}>
                          <SelectTrigger id="project">
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                          <SelectContent>
                            {projects.map(p => (
                              <SelectItem key={p.name} value={p.name}>{p.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <QuickAddProjectDialog />
                      </div>
                  </div>
                </div>
              </FormSectionCard>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormSectionCard title="EXPENSE INFO">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <Label htmlFor="expense-head">EXPENSE HEAD *</Label>
                    <Select value={expenseHead} onValueChange={setExpenseHead}>
                      <SelectTrigger id="expense-head">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Art Dept">Art Dept</SelectItem>
                        <SelectItem value="Camera Dept">Camera Dept</SelectItem>
                        <SelectItem value="Catering">Catering</SelectItem>
                        <SelectItem value="Lighting">Lighting</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="fixed-assets">FIXED ASSETS</Label>
                    <Switch id="fixed-assets" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="product-service">PRODUCT/SERVICE</Label>
                    <Input id="product-service" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="prepaid-exp">PREPAID EXP</Label>
                    <Switch id="prepaid-exp" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="narration">NARRATION</Label>
                    <Textarea id="narration" placeholder="Enter details..." value={narration} onChange={e => setNarration(e.target.value)} />
                  </div>
                </div>
              </FormSectionCard>

              <FormSectionCard title="ITEM INFO">
                  <div className="space-y-4">
                      <div className="space-y-1">
                          <Label htmlFor="unit">UNIT</Label>
                          <Input id="unit" />
                      </div>
                      <div className="space-y-1">
                          <Label htmlFor="qty">QTY</Label>
                          <Input id="qty" type="number" />
                      </div>
                      <div className="space-y-1">
                          <Label htmlFor="price">PRICE</Label>
                          <div className="relative">
                              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                              <Input id="price" type="number" className="pl-8" />
                          </div>
                      </div>
                      <div className="space-y-1">
                          <Label htmlFor="hsn-code">HSN CODE</Label>
                          <Input id="hsn-code" />
                      </div>
                  </div>
              </FormSectionCard>
            </div>
          </div>

          <div className="lg:col-span-1">
            <FormSectionCard title="AMOUNT INFO">
              <div className="space-y-4">
                <div className="space-y-1">
                  <Label htmlFor="currency">CURRENCY *</Label>
                  <Select defaultValue="inr" disabled>
                    <SelectTrigger id="currency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inr">INR</SelectItem>
                      <SelectItem value="usd">USD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="total-amount">TOTAL AMOUNT *</Label>
                  <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                      <Input id="total-amount" type="number" className="pl-8" value={totalAmount} onChange={e => setTotalAmount(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="net-amount">NET AMOUNT</Label>
                  <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                      <Input id="net-amount" type="number" value="0.00" readOnly className="pl-8 bg-muted/50" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="mark-as-paid">MARK AS PAID</Label>
                  <Switch id="mark-as-paid" />
                </div>
                <RecordPaymentDialog />
              </div>
            </FormSectionCard>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <Button asChild variant="outline" type="button">
            <Link href="/expenses">Back</Link>
          </Button>
          <Button type="submit">Save Expense</Button>
        </div>
      </form>
    </div>
  );
}
