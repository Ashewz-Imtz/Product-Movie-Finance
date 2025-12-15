
'use client';

import { useState } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { MainHeader } from '@/components/dashboard/main-header';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import {
  Currency,
  Plus,
  CheckCircle,
  IndianRupee,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';

const initialExpenseHeads = [
  'Art Dept',
  'Camera Dept',
  'Catering',
  'Lighting',
  'Location',
  'Makeup/Hair',
  'Production',
  'Sound',
  'Talent',
];

export default function SettingsPage() {
  const [expenseHeads, setExpenseHeads] = useState(initialExpenseHeads);
  const [newCategory, setNewCategory] = useState('');

  const handleAddCategory = () => {
    if (newCategory.trim() && !expenseHeads.includes(newCategory.trim())) {
      setExpenseHeads([...expenseHeads, newCategory.trim()]);
      setNewCategory('');
    }
  };

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <MainHeader />
        <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-10">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">System Configuration</h1>
          </div>
          <Separator />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Expense Heads</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="manage">
                    <TabsList className="mb-4">
                      <TabsTrigger value="manage">Manage List</TabsTrigger>
                      <TabsTrigger value="bulk">Bulk Add</TabsTrigger>
                    </TabsList>
                    <TabsContent value="manage">
                      <div className="flex gap-2 mb-4">
                        <Input
                          placeholder="Enter category name..."
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                        />
                        <Button size="icon" onClick={handleAddCategory}>
                          <Plus />
                        </Button>
                      </div>
                      <ScrollArea className="h-72 w-full pr-4">
                        <div className="space-y-2">
                          {expenseHeads.map((head, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between rounded-md border p-3"
                            >
                              <p>{head}</p>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </TabsContent>
                    <TabsContent value="bulk">
                      <p>Bulk add functionality coming soon.</p>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between rounded-md border p-4">
                    <div className="flex items-center gap-3">
                      <IndianRupee className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">Default Currency</span>
                    </div>
                    <span className="font-semibold">INR (₹)</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md border p-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">Approval Limit</span>
                    </div>
                    <span className="font-semibold">₹50,000</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
