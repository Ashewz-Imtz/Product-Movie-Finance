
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

export default function LoansPage() {
  const { loans } = useProjects();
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
              <h1 className="text-2xl font-semibold">Loan Management</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild>
                <Link href="/loans/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Loan
                </Link>
              </Button>
            </div>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Loan Management</CardTitle>
              <CardDescription>
                A list of all loans.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loans && loans.length > 0 ? (
                 <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Lender</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loans.map((loan) => (
                      <TableRow key={loan.id}>
                        <TableCell>{loan.date}</TableCell>
                        <TableCell className="font-medium">{loan.lender}</TableCell>
                        <TableCell>
                           <Badge variant={loan.status === 'Active' ? 'default' : 'secondary'}>{loan.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">{loan.amount}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                 <p>No loans recorded yet.</p>
              )}
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
