
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export type Project = {
  name: string;
  type: "Commercial" | "Feature Film" | "TV Series" | "Advertisement" | "Film" | "Series" | "Event" | "Others";
  spent: string;
  health: number; // Changed to number for progress bar
};

const HealthBar = ({ health }: { health: Project["health"] }) => {
  const getHealthColor = () => {
    if (health > 75) return "bg-green-500";
    if (health > 40) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="w-full bg-muted rounded-full h-2.5">
      <div
        className={`h-2.5 rounded-full ${getHealthColor()}`}
        style={{ width: `${health}%` }}
      ></div>
    </div>
  );
};

export function ActiveProjectsTable({ projects }: { projects: Project[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>All Projects</CardTitle>
          <CardDescription>An overview of all your projects.</CardDescription>
        </div>
        <Button asChild>
            <Link href="/project/new">
                <Plus className="mr-2 h-4 w-4" />
                Add New Project
            </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Spent</TableHead>
              <TableHead className="w-[150px]">Health</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.name}>
                <TableCell className="font-medium">{project.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{project.type}</Badge>
                </TableCell>
                <TableCell>{project.spent}</TableCell>
                <TableCell>
                  <HealthBar health={project.health} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
