
'use client';

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MainHeader } from "@/components/dashboard/main-header";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Plus } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useProjects } from "@/context/ProjectContext";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AdvancesPage() {
  const { advances } = useProjects();

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild>
                <Link href="/finance">
                  <ArrowLeft />
                </Link>
              </Button>
              <h1 className="text-2xl font-semibold">Advance Payments</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild>
                <Link href="/advances/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Advance
                </Link>
              </Button>
            </div>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Advance Payments</CardTitle>
              <CardDescription>
                A list of all advance payments.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {advances && advances.length > 0 ? (
                 <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Payee</TableHead>
                      <TableHead>Project</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {advances.map((advance) => (
                      <TableRow key={advance.id}>
                        <TableCell>{advance.date}</TableCell>
                        <TableCell className="font-medium">{advance.payee}</TableCell>
                        <TableCell>{advance.project}</TableCell>
                        <TableCell>
                           <Badge variant={advance.status === 'Settled' ? 'default' : 'secondary'}>{advance.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">{advance.amount}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p>No advance payments recorded yet.</p>
              )}
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
