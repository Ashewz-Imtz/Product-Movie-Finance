
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Project } from '@/components/dashboard/active-projects-table';
import type { Metric } from '@/components/dashboard/overview-cards';
import type { Expense } from '@/components/expenses/expenses-list';
import type { MockDataOutput } from '@/ai/flows/generate-mock-data';

export type Vendor = {
    name: string;
    category: string;
    bank: string;
    account: string;
    status: "Active" | "Inactive";
};

export type Advance = {
    id: string;
    payee: string;
    project: string;
    amount: string;
    date: string;
    status: "Pending" | "Settled";
};


const initialProjects: Project[] = [
  { name: "Summer Campaign TVC", type: "Advertisement", spent: "₹1,40,000.00", health: 80 },
  { name: "Urban Life Docu", type: "Film", spent: "₹50,000.00", health: 95 },
  { name: "Project Phoenix", type: "Commercial", spent: "₹2,50,000", health: 75 },
  { name: "The Serpent's Kiss", type: "Feature Film", spent: "₹12,00,000", health: 85 },
  { name: "Downtown Chronicles", type: "TV Series", spent: "₹8,50,000", health: 50 },
];

const initialMetrics: Omit<Metric, 'Icon' | 'iconBg' | 'iconColor'>[] = [
  { title: "Total Budget", value: "₹23,00,000.00" },
  { title: "Actual Spend", value: "₹15,000.00" },
  { title: "Pending Approval", value: "1" },
  { title: "Pending Payment", value: "1" },
];

const initialVendors: Vendor[] = [
  { name: "Star Catering", category: "Catering", bank: "SBI", account: "20334881122", status: "Active" },
  { name: "CineRentals Pvt Ltd", category: "Camera Dept", bank: "HDFC Bank", account: "501002348811", status: "Active" },
];

const initialExpenses: Expense[] = [
  { id: "exp-001", payType: "OFFICE PAY", title: "Skypanels and Stands", vendor: "CineRentals Pvt Ltd", campaign: "Summer Campaign TVC", amount: "₹45,000.00", status: "Draft", category: "Lighting", date: "2025-12-15" },
  { id: "exp-002", payType: "OFFICE PAY", title: "Lens Kit Advance", vendor: "CineRentals Pvt Ltd", campaign: "Urban Life Docu", amount: "₹50,000.00", status: "Submitted", category: "Camera Dept", date: "2025-12-15" },
  { id: "exp-003", payType: "OFFICE PAY", title: "Alexa Mini Package - 3 Days", vendor: "CineRentals Pvt Ltd", campaign: "Summer Campaign TVC", amount: "₹1,25,000.00", status: "Approved", category: "Camera Dept", date: "2025-12-15" },
];

const initialAdvances: Advance[] = [
    { id: "adv-001", payee: "John Doe", project: "Summer Campaign TVC", amount: "₹25,000.00", date: "2025-12-10", status: "Pending" }
];


type ProjectContextType = {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  addProject: (project: Project) => void;
  metrics: Omit<Metric, 'Icon' | 'iconBg' | 'iconColor'>[];
  setMetrics: React.Dispatch<React.SetStateAction<Omit<Metric, 'Icon' | 'iconBg' | 'iconColor'>[]>>;
  vendors: Vendor[];
  setVendors: React.Dispatch<React.SetStateAction<Vendor[]>>;
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
  advances: Advance[];
  setAdvances: React.Dispatch<React.SetStateAction<Advance[]>>;
  updateAllMockData: (data: MockDataOutput) => void;
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [metrics, setMetrics] = useState<Omit<Metric, 'Icon' | 'iconBg' | 'iconColor'>[]>(initialMetrics);
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [advances, setAdvances] = useState<Advance[]>(initialAdvances);


  const addProject = (project: Project) => {
    // @ts-ignore
    setProjects((prevProjects) => [project, ...prevProjects]);
  };
  
  const updateAllMockData = (data: MockDataOutput) => {
    setMetrics(data.metrics);
    setProjects(data.projects);
    setVendors(data.vendors);
    setExpenses(data.expenses);
    setAdvances(data.advances);
  }

  return (
    <ProjectContext.Provider value={{ 
        projects, setProjects, addProject, 
        metrics, setMetrics,
        vendors, setVendors,
        expenses, setExpenses,
        advances, setAdvances,
        updateAllMockData
    }}>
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
