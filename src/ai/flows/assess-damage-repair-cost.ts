'use server';

/**
 * @fileOverview An AI agent for assessing damage repair costs based on damage reports and historical data.
 *
 * - assessDamageRepairCost - A function that takes damage details and assists in determining repair costs.
 * - AssessDamageRepairCostInput - The input type for the assessDamageRepairCost function.
 * - AssessDamageRepairCostOutput - The return type for the assessDamageRepairCost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessDamageRepairCostInputSchema = z.object({
  damageDescription: z
    .string()
    .describe('Detailed description of the equipment damage.'),
  photoDataUri: z
    .string()
    .describe(
      "A photo of the damaged equipment, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  equipmentType: z.string().describe('Type of equipment damaged.'),
  historicalRepairData: z
    .string()
    .optional()
    .describe('Historical repair data for similar damages, if available.'),
  vendorInformation: z
    .string()
    .optional()
    .describe('Vendor information for potential repairs, if available.'),
});
export type AssessDamageRepairCostInput = z.infer<typeof AssessDamageRepairCostInputSchema>;

const AssessDamageRepairCostOutputSchema = z.object({
  estimatedRepairCost: z
    .string()
    .describe('Estimated cost for repairing the damage.'),
  repairRecommendations: z
    .string()
    .describe('Recommendations for the repair process.'),
});
export type AssessDamageRepairCostOutput = z.infer<typeof AssessDamageRepairCostOutputSchema>;

export async function assessDamageRepairCost(
  input: AssessDamageRepairCostInput
): Promise<AssessDamageRepairCostOutput> {
  return assessDamageRepairCostFlow(input);
}

const assessDamageRepairCostPrompt = ai.definePrompt({
  name: 'assessDamageRepairCostPrompt',
  input: {schema: AssessDamageRepairCostInputSchema},
  output: {schema: AssessDamageRepairCostOutputSchema},
  prompt: `You are an expert damage assessment assistant. Analyze the damage report and provide an estimated repair cost and recommendations.

Damage Description: {{{damageDescription}}}
Equipment Type: {{{equipmentType}}}
Photo: {{media url=photoDataUri}}

Historical Repair Data: {{{historicalRepairData}}}
Vendor Information: {{{vendorInformation}}}

Based on the provided information, estimate the repair cost and suggest repair recommendations.
`,
});

const assessDamageRepairCostFlow = ai.defineFlow(
  {
    name: 'assessDamageRepairCostFlow',
    inputSchema: AssessDamageRepairCostInputSchema,
    outputSchema: AssessDamageRepairCostOutputSchema,
  },
  async input => {
    const {output} = await assessDamageRepairCostPrompt(input);
    return output!;
  }
);
