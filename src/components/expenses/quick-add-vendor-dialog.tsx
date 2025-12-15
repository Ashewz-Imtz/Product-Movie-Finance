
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
import { Plus } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function QuickAddVendorDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add New Vendor</DialogTitle>
        </DialogHeader>
        <form className="space-y-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                <Label htmlFor="vendor-name">Vendor Name</Label>
                <Input id="vendor-name" placeholder="Vendor Name" />
                </div>
                <div className="space-y-2">
                <Label htmlFor="vendor-category">Vendor Category</Label>
                <Select>
                    <SelectTrigger id="vendor-category">
                    <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="catering">Catering</SelectItem>
                    <SelectItem value="camera-dept">Camera Dept</SelectItem>
                    <SelectItem value="lighting">Lighting</SelectItem>
                    <SelectItem value="sound">Sound</SelectItem>
                    <SelectItem value="art-dept">Art Dept</SelectItem>
                    </SelectContent>
                </Select>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                <Label htmlFor="bank-name">Bank Name</Label>
                <Input id="bank-name" placeholder="Bank Name" />
                </div>
                <div className="space-y-2">
                <Label htmlFor="account-no">Account No</Label>
                <Input id="account-no" placeholder="Account No" />
                </div>
                <div className="space-y-2">
                <Label htmlFor="ifsc-code">IFSC Code</Label>
                <Input id="ifsc-code" placeholder="IFSC Code" />
                </div>
            </div>
        </form>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="ghost">
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit">Save Vendor</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
