
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Project } from './active-projects-table';
import { Badge } from "../ui/badge";
import { Film, Tv, MonitorPlay } from "lucide-react";


const HealthBar = ({ health }: { health: Project["health"] }) => {
  const getHealthColor = () => {
    if (health > 75) return "bg-green-500";
    if (health > 40) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="w-full bg-muted rounded-full h-1.5 flex items-center">
      <div
        className={`h-1.5 rounded-full ${getHealthColor()}`}
        style={{ width: `${health}%` }}
      ></div>
    </div>
  );
};

const TypeIcon = ({ type }: { type: Project["type"] }) => {
    const iconMap = {
        "Advertisement": <MonitorPlay className="w-4 h-4 text-muted-foreground" />,
        "Film": <Film className="w-4 h-4 text-muted-foreground" />,
        "Feature Film": <Film className="w-4 h-4 text-muted-foreground" />,
        "TV Series": <Tv className="w-4 h-4 text-muted-foreground" />,
    }
    // @ts-ignore
    return iconMap[type] || <MonitorPlay className="w-4 h-4 text-muted-foreground" />;
}


export function ActiveProjects({ projects }: { projects: Project[] }) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Active Projects</CardTitle>
        </div>
        <Button asChild variant="link" className="text-primary">
            <Link href="/projects">
                View All
            </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
            <div className="grid grid-cols-12 text-xs font-semibold text-muted-foreground px-4">
                <div className="col-span-4">PROJECT NAME</div>
                <div className="col-span-2">TYPE</div>
                <div className="col-span-3 text-right">SPENT</div>
                <div className="col-span-3 text-right">HEALTH</div>
            </div>
            {projects.map((project) => (
              <div key={project.name} className="grid grid-cols-12 items-center text-sm font-medium border-t py-3 px-4">
                <div className="col-span-4">{project.name}</div>
                <div className="col-span-2">
                    <Badge variant="outline" className="font-normal bg-card">
                        <TypeIcon type={project.type} />
                        <span className="ml-2">{project.type}</span>
                    </Badge>
                </div>
                <div className="col-span-3 text-right">{project.spent}</div>
                <div className="col-span-3 flex justify-end items-center">
                    <div className="w-24">
                     <HealthBar health={project.health} />
                    </div>
                </div>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
