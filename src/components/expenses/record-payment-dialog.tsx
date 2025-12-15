'use client';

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';

export function RecordPaymentDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full">
          Record Payment
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle>Record Payment</DialogTitle>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="payee-type">Payee Type</Label>
              <Select>
                <SelectTrigger id="payee-type">
                  <SelectValue placeholder="Vendor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vendor">Vendor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 col-span-2">
              <Label htmlFor="paid-to">Paid To *</Label>
              <Select>
                <SelectTrigger id="paid-to">
                  <SelectValue placeholder="Sample Vendor Inc." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sample-vendor">Sample Vendor Inc.</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             <div className="space-y-2">
              <Label htmlFor="payment-date">Payment Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant={'outline'} className="w-full justify-start text-left font-normal" id="payment-date">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    <span>15/12/2025</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" initialFocus />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (INR)</Label>
               <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">₹</span>
                  <Input id="amount" type="number" defaultValue="77788" className="pl-8" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="account-type">Account T...</Label>
              <Select>
                <SelectTrigger id="account-type">
                  <SelectValue placeholder="Bank" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank">Bank</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="payment-mode">P.M.</Label>
                <Select>
                    <SelectTrigger id="payment-mode">
                        <SelectValue placeholder="P.M." />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="online">Online</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="reference">Reference / Description</Label>
            <Textarea id="reference" placeholder="Reference / Description" />
          </div>
        </div>
        <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="ghost">
                    Cancel
                </Button>
            </DialogClose>
          <Button type="submit">Save Payment</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
