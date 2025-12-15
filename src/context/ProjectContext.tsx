
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Project } from '@/components/dashboard/active-projects-table';

const initialProjects: Project[] = [
  { name: "Project Phoenix", type: "Commercial", spent: "$250,000", health: "Healthy" },
  { name: "The Serpent's Kiss", type: "Feature Film", spent: "$1,200,000", health: "Healthy" },
  { name: "Downtown Chronicles", type: "TV Series", spent: "$850,000", health: "At Risk" },
  { name: "Adrenaline Rush", type: "Commercial", spent: "$150,000", health: "Needs Attention" },
  { name: "Echoes of Tomorrow", type: "Feature Film", spent: "$3,500,000", health: "Healthy" },
];

type ProjectContextType = {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  addProject: (project: Project) => void;
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  const addProject = (project: Project) => {
    setProjects((prevProjects) => [project, ...prevProjects]);
  };

  return (
    <ProjectContext.Provider value={{ projects, setProjects, addProject }}>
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
