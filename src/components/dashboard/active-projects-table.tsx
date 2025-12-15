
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
  health: "Healthy" | "At Risk" | "Needs Attention";
};

const HealthBadge = ({ health }: { health: Project["health"] }) => {
  const healthConfig = {
    "Healthy": {
      className: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300",
      dotClassName: "bg-green-500",
    },
    "At Risk": {
      className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300",
      dotClassName: "bg-yellow-500",
    },
    "Needs Attention": {
      className: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300",
      dotClassName: "bg-red-500",
    },
  };

  const config = healthConfig[health];

  return (
    <Badge variant="outline" className={`border-0 ${config.className}`}>
      <span className={`mr-2 h-2 w-2 rounded-full ${config.dotClassName}`}></span>
      {health}
    </Badge>
  );
};

export function ActiveProjectsTable({ projects }: { projects: Project[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Active Projects</CardTitle>
          <CardDescription>An overview of your current projects.</CardDescription>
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
              <TableHead>Health</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.name}>
                <TableCell className="font-medium">{project.name}</TableCell>
                <TableCell>{project.type}</TableCell>
                <TableCell>{project.spent}</TableCell>
                <TableCell>
                  <HealthBadge health={project.health} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
