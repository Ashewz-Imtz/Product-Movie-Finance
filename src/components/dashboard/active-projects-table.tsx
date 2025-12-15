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

type Project = {
  name: string;
  type: "Commercial" | "Feature Film" | "TV Series";
  spent: string;
  health: "Healthy" | "At Risk" | "Needs Attention";
};

const projects: Project[] = [
  { name: "Project Phoenix", type: "Commercial", spent: "$250,000", health: "Healthy" },
  { name: "The Serpent's Kiss", type: "Feature Film", spent: "$1,200,000", health: "Healthy" },
  { name: "Downtown Chronicles", type: "TV Series", spent: "$850,000", health: "At Risk" },
  { name: "Adrenaline Rush", type: "Commercial", spent: "$150,000", health: "Needs Attention" },
  { name: "Echoes of Tomorrow", type: "Feature Film", spent: "$3,500,000", health: "Healthy" },
];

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

export function ActiveProjectsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Projects</CardTitle>
        <CardDescription>An overview of your current projects.</CardDescription>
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
