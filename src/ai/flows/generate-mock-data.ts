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
  type: z.enum(['Commercial', 'Feature Film', 'TV Series']),
  spent: z.string(),
  health: z.enum(['Healthy', 'At Risk', 'Needs Attention']),
});

const MockDataOutputSchema = z.object({
  metrics: z.array(MetricSchema).length(4),
  projects: z.array(ProjectSchema).min(5),
});

export type MockDataOutput = z.infer<typeof MockDataOutputSchema>;

export async function generateMockData(): Promise<MockDataOutput> {
  return generateMockDataFlow();
}

const prompt = ai.definePrompt({
  name: 'generateMockDataPrompt',
  output: { schema: MockDataOutputSchema },
  prompt: `You are a helpful assistant that generates mock data for a production finance dashboard.
  
  Generate a list of 4 metrics for the overview cards. The titles should be "Total Budget", "Actual Spend", "Pending Approvals", and "Pending Payments". The values should be realistic dollar amounts.
  
  Generate a list of at least 5 active projects. Each project should have a creative name, a type ('Commercial', 'Feature Film', or 'TV Series'), a spent amount, and a health status ('Healthy', 'At Risk', or 'Needs Attention').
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
