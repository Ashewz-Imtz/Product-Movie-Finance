"use client";

import {
  Card,
  CardContent,
  CardDescription,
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
import { ArrowLeft, CalendarIcon, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";

const FormSection = ({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) => (
  <Card>
    <CardContent className="p-6">
      <div className="flex items-start gap-4">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
          {number}
        </div>
        <div className="flex-1 space-y-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          {children}
        </div>
      </div>
    </CardContent>
  </Card>
);

export function NewExpenseForm() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/expenses" passHref>
             <Button variant="ghost" size="icon">
                <ArrowLeft />
             </Button>
          </Link>
          <h1 className="text-2xl font-semibold">New Expense</h1>
        </div>
        <Badge variant="outline" className="border-gray-300 bg-gray-50 text-gray-700">DRAFT</Badge>
      </div>

      <FormSection number={1} title="VENDOR & PROJECT">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="supplier">
              SELECT SUPPLIER
            </label>
            <div className="flex items-center gap-2">
              <Select>
                <SelectTrigger id="supplier">
                  <SelectValue placeholder="Select Vendor..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cine-rentals">
                    CineRentals Pvt Ltd
                  </SelectItem>
                  <SelectItem value="light-source">The Light Source</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="description">
              DESCRIPTION
            </label>
            <Textarea
              id="description"
              placeholder="Enter expense narration..."
              className="min-h-[100px]"
            />
          </div>
          <div className="space-y-2">
            <label
              className="text-sm font-medium"
              htmlFor="project-allocation"
            >
              PROJECT ALLOCATION
            </label>
            <Select>
              <SelectTrigger id="project-allocation">
                <SelectValue placeholder="Select Project..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="summer-campaign">
                  Summer Campaign TVC
                </SelectItem>
                <SelectItem value="urban-life">Urban Life Docu</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </FormSection>

      <FormSection number={2} title="INVOICE & DETAILS">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="bill-number">
              BILL NUMBER
            </label>
            <Input id="bill-number" placeholder="e.g. INV-2024-001" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="bill-date">
              BILL DATE
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className="w-full justify-start text-left font-normal"
                >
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
            <label className="text-sm font-medium" htmlFor="expense-head">
              EXPENSE HEAD
            </label>
            <Select>
              <SelectTrigger id="expense-head">
                <SelectValue placeholder="Art Dept" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="art-dept">Art Dept</SelectItem>
                <SelectItem value="camera-dept">Camera Dept</SelectItem>
                <SelectItem value="lighting">Lighting</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </FormSection>
    </div>
  );
}