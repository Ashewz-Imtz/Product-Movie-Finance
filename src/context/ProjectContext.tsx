
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Project } from '@/components/dashboard/active-projects-table';
import type { Metric } from '@/components/dashboard/overview-cards';
import { Film, Tv } from 'lucide-react';

const initialProjects: Project[] = [
  { name: "Summer Campaign TVC", type: "Advertisement", spent: "₹1,40,000.00", health: 80 },
  { name: "Urban Life Docu", type: "Film", spent: "₹50,000.00", health: 95 },
  { name: "Project Phoenix", type: "Commercial", spent: "$250,000", health: 75 },
  { name: "The Serpent's Kiss", type: "Feature Film", spent: "$1,200,000", health: 85 },
  { name: "Downtown Chronicles", type: "TV Series", spent: "$850,000", health: 50 },
  { name: "Adrenaline Rush", type: "Commercial", spent: "$150,000", health: 30 },
  { name: "Echoes of Tomorrow", type: "Feature Film", spent: "$3,500,000", health: 90 },
];

const initialMetrics: Omit<Metric, 'Icon' | 'iconBg' | 'iconColor'>[] = [
  {
    title: "Total Budget",
    value: "₹23,00,000.00",
  },
  {
    title: "Actual Spend",
    value: "₹15,000.00",
  },
  {
    title: "Pending Approval",
    value: "1",
  },
  {
    title: "Pending Payment",
    value: "1",
  },
];


type ProjectContextType = {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  addProject: (project: Project) => void;
  metrics: Omit<Metric, 'Icon' | 'iconBg' | 'iconColor'>[];
  setMetrics: React.Dispatch<React.SetStateAction<Omit<Metric, 'Icon' | 'iconBg' | 'iconColor'>[]>>;
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [metrics, setMetrics] = useState<Omit<Metric, 'Icon' | 'iconBg' | 'iconColor'>[]>(initialMetrics);

  const addProject = (project: Project) => {
    // @ts-ignore
    setProjects((prevProjects) => [project, ...prevProjects]);
  };

  return (
    <ProjectContext.Provider value={{ projects, setProjects, addProject, metrics, setMetrics }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};
