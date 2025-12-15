"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  CalendarIcon,
  Plus,
  Upload,
  Paperclip,
  Trash2,
  List,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
import { useState, useRef } from "react";
import Image from "next/image";

const FormSection = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div>
    <h3 className="mb-4 text-sm font-medium uppercase text-muted-foreground">
      {title}
    </h3>
    <div className="space-y-4">{children}</div>
  </div>
);

export function NewExpenseForm() {
  const [invoiceFile, setInvoiceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setInvoiceFile(file);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setPreviewUrl(null);
      }
    }
  };

  const handleChooseFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setInvoiceFile(null);
    setPreviewUrl(null);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between py-4 border-b">
        <div className="flex items-center gap-4">
          <Link href="/expenses" passHref>
            <Button variant="ghost" size="icon">
              <ArrowLeft />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">New Expense</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">Add to expense claim</Button>
          <Button>
            <Upload className="mr-2 h-4 w-4" /> Publish
          </Button>
        </div>
      </header>
      <div className="grid lg:grid-cols-2 flex-1 gap-6 p-6">
        <div className="flex flex-col gap-4">
          <Tabs defaultValue="preview">
            <TabsList>
              <TabsTrigger value="preview">Invoice Preview</TabsTrigger>
              <TabsTrigger value="controls">Zoom/Download Controls</TabsTrigger>
            </TabsList>
          </Tabs>
          <Card className="flex-1 flex items-center justify-center bg-muted/20 border-dashed relative">
             {previewUrl ? (
              <div className="relative w-full h-full">
                <Image src={previewUrl} alt="Invoice Preview" fill style={{ objectFit: 'contain' }} />
                 <Button variant="destructive" size="icon" className="absolute top-2 right-2" onClick={handleRemoveFile}>
                    <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ) : invoiceFile ? (
                 <div className="text-center p-8 rounded-lg bg-card border border-border shadow-sm relative">
                    <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-2 text-muted-foreground">{invoiceFile.name}</p>
                    <Button variant="destructive" size="icon" className="absolute top-2 right-2" onClick={handleRemoveFile}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ) : (
              <div className="text-center p-8 rounded-lg bg-card border border-border shadow-sm">
                <p className="text-muted-foreground mb-2">No Invoice File Uploaded</p>
                <Input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                <Button variant="outline" onClick={handleChooseFileClick}>
                  <Paperclip className="mr-2 h-4 w-4" />
                  Choose Invoice File
                </Button>
              </div>
            )}
          </Card>
        </div>
        <div className="space-y-6 overflow-auto pr-2">
           <Tabs defaultValue="details">
            <TabsList>
                <TabsTrigger value="details"><List className="mr-2" /> Details</TabsTrigger>
            </TabsList>
            <TabsContent value="details">
                <Card>
                    <CardHeader>
                        <CardTitle>Basic Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <FormSection title="Document Info">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label htmlFor="bill-no">Bill No.</Label>
                                    <Input id="bill-no" placeholder="e.g. 18034079090" />
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="bill-date">Bill Date *</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <Button variant={"outline"} className="w-full justify-start text-left font-normal" id="bill-date">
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
                                    <Label htmlFor="due-date">Due date</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                        <Button variant={"outline"} className="w-full justify-start text-left font-normal" id="due-date">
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
                                    <Label htmlFor="voucher-type">Voucher Type</Label>
                                    <Select>
                                        <SelectTrigger id="voucher-type">
                                            <SelectValue placeholder="No Vouchers" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="no-vouchers">No Vouchers</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="doc-ref">Document Reference</Label>
                                    <Input id="doc-ref" placeholder="e.g. 0035/004018868" />
                                </div>
                            </div>
                        </FormSection>
                        <FormSection title="Supplier Info">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label htmlFor="supplier">Supplier *</Label>
                                    <div className="flex items-center gap-2">
                                        <Select>
                                            <SelectTrigger id="supplier"><SelectValue placeholder="Select..." /></SelectTrigger>
                                            <SelectContent><SelectItem value="cine-rentals">CineRentals Pvt Ltd</SelectItem></SelectContent>
                                        </Select>
                                        <Button variant="outline" size="icon"><Plus className="h-4 w-4" /></Button>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="supplier-gst">Supplier GST</Label>
                                    <Input id="supplier-gst" placeholder="Supplier's GST" />
                                </div>
                            </div>
                        </FormSection>
                        <FormSection title="Payment Status">
                             <div className="space-y-1">
                                <Label htmlFor="narration">Narration / Description</Label>
                                <Textarea id="narration" placeholder="e.g. Use supplier master details" />
                            </div>
                        </FormSection>
                        <FormSection title="Expense Info">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label htmlFor="expense-head">Category (Expense Head) *</Label>
                                    <Select>
                                        <SelectTrigger id="expense-head"><SelectValue placeholder="Select..." /></SelectTrigger>
                                        <SelectContent><SelectItem value="art-dept">Art Dept</SelectItem></SelectContent>
                                    </Select>
                                </div>
                                <div className="flex items-center justify-between pt-6">
                                    <Label htmlFor="mark-as-paid">Mark as Paid</Label>
                                    <Switch id="mark-as-paid" />
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="payment-method">Payment method</Label>
                                     <Select disabled>
                                        <SelectTrigger id="payment-method"><SelectValue placeholder="-" /></SelectTrigger>
                                        <SelectContent></SelectContent>
                                    </Select>
                                </div>
                                 <div className="space-y-1">
                                    <Label htmlFor="po-number">Extracted PO Number</Label>
                                    <Input id="po-number" placeholder="e.g. 1387-00" />
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="doc-owner">Document Owner</Label>
                                    <Select>
                                        <SelectTrigger id="doc-owner"><SelectValue placeholder="Invoices Invoices" /></SelectTrigger>
                                        <SelectContent><SelectItem value="invoices">Invoices Invoices</SelectItem></SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </FormSection>
                        <FormSection title="Amount Info">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label htmlFor="currency">Currency</Label>
                                    <Select defaultValue="inr">
                                        <SelectTrigger id="currency"><SelectValue/></SelectTrigger>
                                        <SelectContent><SelectItem value="inr">INR</SelectItem></SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="total-amount">Total Amount *</Label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                                        <Input id="total-amount" type="number" defaultValue="0.00" className="pl-8" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="tax-amount">Tax Amount</Label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                                        <Input id="tax-amount" type="number" defaultValue="0.00" className="pl-8" />
                                    </div>
                                </div>
                                 <div className="space-y-1">
                                    <Label htmlFor="cgst-amount">CGST Amount</Label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                                        <Input id="cgst-amount" type="number" defaultValue="0" className="pl-8" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="sgst-amount">SGST Amount</Label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                                        <Input id="sgst-amount" type="number" defaultValue="0" className="pl-8" />
                                    </div>
                                d_iv>
                                 <div className="space-y-1">
                                    <Label htmlFor="igst-amount">IGST Amount</Label>
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                                        <Input id="igst-amount" type="number" defaultValue="0" className="pl-8" />
                                    </div>
                                </div>
                            </div>
                        </FormSection>
                         <div className="flex justify-end gap-2">
                             <Button variant="ghost">Cancel</Button>
                             <Button>Save</Button>
                         </div>
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

    