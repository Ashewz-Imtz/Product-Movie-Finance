
'use server';
/**
 * @fileOverview A flow to generate mock data for the dashboard.
 *
 * - generateMockData - A function that generates mock data.
 * - MockDataOutput - The return type for the generateMockData function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MetricSchema = z.object({
  title: z.string(),
  value: z.string(),
});

const ProjectSchema = z.object({
  name: z.string(),
  type: z.enum(['Commercial', 'Feature Film', 'TV Series', 'Advertisement', 'Film', 'Series', 'Event', 'Others']),
  spent: z.string(),
  health: z.number().min(0).max(100),
});

const VendorSchema = z.object({
    name: z.string(),
    category: z.string(),
    bank: z.string(),
    account: z.string(),
    status: z.enum(["Active", "Inactive"]),
})

const ExpenseSchema = z.object({
    id: z.string().describe("a unique id for the expense like exp-001"),
    payType: z.string().describe("e.g. OFFICE PAY"),
    title: z.string(),
    vendor: z.string().describe("An existing vendor name from the generated vendors list"),
    campaign: z.string().describe("An existing project name from the generated projects list"),
    amount: z.string().describe("A realistic amount in Indian Rupees (₹)"),
    status: z.enum(["Draft", "Submitted", "Approved"]),
    category: z.string().describe("e.g. Lighting, Camera Dept"),
    date: z.string().describe("a date in yyyy-mm-dd format"),
});

const AdvanceSchema = z.object({
    id: z.string().describe("a unique id for the advance like adv-001"),
    payee: z.string().describe("A person's name"),
    project: z.string().describe("An existing project name from the generated projects list"),
    amount: z.string().describe("A realistic amount in Indian Rupees (₹)"),
    date: z.string().describe("a date in yyyy-mm-dd format"),
    status: z.enum(["Pending", "Settled"]),
});


const MockDataOutputSchema = z.object({
  metrics: z.array(MetricSchema).length(4),
  projects: z.array(ProjectSchema).min(5).max(8),
  vendors: z.array(VendorSchema).min(5).max(8),
  expenses: z.array(ExpenseSchema).min(5).max(8),
  advances: z.array(AdvanceSchema).min(3).max(5),
});

export type MockDataOutput = z.infer<typeof MockDataOutputSchema>;

export async function generateMockData(): Promise<MockDataOutput> {
  return generateMockDataFlow();
}

const prompt = ai.definePrompt({
  name: 'generateMockDataPrompt',
  output: { schema: MockDataOutputSchema },
  prompt: `You are a helpful assistant that generates mock data for a production finance dashboard.
  
  Generate a list of 4 metrics for the overview cards. The titles should be "Total Budget", "Actual Spend", "Pending Approval", and "Pending Payment". The values should be realistic dollar amounts in Indian Rupees (₹). For the pending counts, just use a number.
  
  Generate a list of 5 to 8 active projects. Each project should have a creative name, a type ('Commercial', 'Feature Film', 'TV Series', etc.), a spent amount in Indian Rupees (₹), and a health status as a percentage (0-100).

  Generate a list of 5 to 8 vendors. Each vendor should have a name, a category (e.g. 'Catering', 'Camera Dept'), bank name, a bank account number, and a status ('Active' or 'Inactive').

  Generate a list of 5 to 8 expenses. Each expense must be associated with one of the generated projects and one of the generated vendors.

  Generate a list of 3 to 5 advance payments. Each advance must be associated with one of the generated projects.
  `,
});

const generateMockDataFlow = ai.defineFlow(
  {
    name: 'generateMockDataFlow',
    outputSchema: MockDataOutputSchema,
  },
  async () => {
    const { output } = await prompt();
    return output!;
  }
);
