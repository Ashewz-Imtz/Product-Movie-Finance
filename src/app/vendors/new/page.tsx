
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function NewVendorPage() {
  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-10">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/vendors">
                <ArrowLeft />
              </Link>
            </Button>
            <h1 className="text-3xl font-bold">Vendors</h1>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-6">
              <div className="flex items-center mb-6">
                <div className="w-1 bg-primary h-6 mr-3"></div>
                <h2 className="text-xl font-semibold">New Vendor</h2>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="vendor-name">Vendor Name</Label>
                    <Input id="vendor-name" placeholder="Vendor Name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vendor-category">Vendor</Label>
                    <Select>
                      <SelectTrigger id="vendor-category">
                        <SelectValue placeholder="Vendor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="catering">Catering</SelectItem>
                        <SelectItem value="camera-dept">Camera Dept</SelectItem>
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
                <div className="flex justify-end gap-4 pt-4">
                  <Button variant="ghost" asChild>
                    <Link href="/vendors">Cancel</Link>
                  </Button>
                  <Button type="submit">Save Vendor</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
