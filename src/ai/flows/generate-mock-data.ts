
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
  
  Generate a list of 4 metrics for the overview cards. The titles should be "Total Budget", "Actual Spend", "Pending Approval", and "Pending Payment". The values should be realistic dollar amounts in Indian Rupees (₹). For the pending counts, just use a number.
  
  Generate a list of at least 5 active projects. Each project should have a creative name, a type ('Commercial', 'Feature Film', 'TV Series', etc.), a spent amount in Indian Rupees (₹), and a health status as a percentage (0-100).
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
