'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized recommendations.
 *
 * The flow takes user activity and preferences as input and returns a list of personalized recommendations
 * for products, services, or VPN connections.
 *
 * @interface PersonalizedRecommendationsInput - Defines the input schema for the personalized recommendations flow.
 * @interface PersonalizedRecommendationsOutput - Defines the output schema for the personalized recommendations flow.
 * @function getPersonalizedRecommendations - The main function to trigger the personalized recommendations flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  userActivity: z
    .string()
    .describe('A summary of the user past activity and preferences.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe(
    'A list of personalized recommendations for products, services, or VPN connections.'
  ),
});
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const personalizedRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `Based on the following user activity and preferences: {{{userActivity}}},
  provide a list of personalized recommendations for products, services, or VPN connections.
  Return the recommendations as a list of strings.
  `,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await personalizedRecommendationsPrompt(input);
    return output!;
  }
);
