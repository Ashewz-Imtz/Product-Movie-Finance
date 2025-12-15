
'use client';
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical, Landmark, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useProjects, type Vendor } from "@/context/ProjectContext";

const VendorCard = ({ vendor }: { vendor: Vendor }) => (
  <Card>
    <CardContent className="p-6 relative">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold">{vendor.name}</h3>
          <Badge variant="secondary" className="mt-2 mb-4">{vendor.category}</Badge>
        </div>
        <Button variant="ghost" size="icon" className="absolute top-4 right-4">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Landmark className="h-4 w-4" />
          <span>{vendor.bank}</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4" />
          <span>{vendor.account}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-6">
        <Badge variant={vendor.status === 'Active' ? "outline" : "destructive"} className={vendor.status === 'Active' ? "border-green-500 text-green-600 bg-green-50" : ""}>
            {vendor.status === 'Active' && <span className="h-2 w-2 mr-2 rounded-full bg-green-500"></span>}
            {vendor.status}
        </Badge>
        <Link href="#" className="text-sm font-medium text-primary hover:underline">
          View Details
        </Link>
      </div>
    </CardContent>
  </Card>
);

export default function VendorsPage() {
  const { vendors } = useProjects();
  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-10">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Vendor Directory</h1>
          </div>

          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Vendors</h2>
            <Button asChild>
              <Link href="/vendors/new">
                <Plus className="mr-2 h-4 w-4" />
                Add Vendor
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.name} vendor={vendor} />
            ))}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
