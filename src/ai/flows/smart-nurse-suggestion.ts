'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting suitable nurses based on user service requests, location, and availability.
 *
 * - suggestNurses - A function that takes a service request and returns a list of suggested nurses.
 * - SuggestNursesInput - The input type for the suggestNurses function.
 * - SuggestNursesOutput - The output type for the suggestNurses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNursesInputSchema = z.object({
  serviceType: z.string().describe('The type of service requested (e.g., elderly care, childcare).'),
  location: z.string().describe('The location where the service is needed.'),
  availability: z.string().describe('The requested date and time for the service.'),
  patientDetails: z.string().optional().describe('Additional details about the patient, if applicable.'),
});
export type SuggestNursesInput = z.infer<typeof SuggestNursesInputSchema>;

const NurseSchema = z.object({
  name: z.string().describe('The name of the nurse.'),
  specialization: z.string().describe('The nurse specialization (e.g., general nursing, elderly care).'),
  experienceYears: z.number().describe('The number of years of experience.'),
  rating: z.number().describe('The average rating of the nurse (e.g., 4.5 out of 5).'),
  availability: z.string().describe('The nurse availability.'),
});

const SuggestNursesOutputSchema = z.array(NurseSchema).describe('A list of nurses best suited for the job');
export type SuggestNursesOutput = z.infer<typeof SuggestNursesOutputSchema>;

export async function suggestNurses(input: SuggestNursesInput): Promise<SuggestNursesOutput> {
  return suggestNursesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNursesPrompt',
  input: {schema: SuggestNursesInputSchema},
  output: {schema: SuggestNursesOutputSchema},
  prompt: `You are an AI assistant designed to suggest the best nurses for a given service request.

  Given the following service request details, suggest a list of nurses who are most suitable for the job. Consider their specialization, experience, rating, location, and availability.

  Service Type: {{{serviceType}}}
  Location: {{{location}}}
  Availability: {{{availability}}}
  Patient Details: {{{patientDetails}}}

  Return a JSON array of nurses, each including name, specialization, experienceYears, rating and availability.
  Example:
  [
    {
      "name": "Fatima Ali",
      "specialization": "Elderly Care",
      "experienceYears": 5,
      "rating": 4.8,
      "availability": "Available on requested date and time"
    },
    {
      "name": "Ahmed Hassan",
      "specialization": "General Nursing",
      "experienceYears": 3,
      "rating": 4.5,
      "availability": "Available on requested date and time"
    }
  ]
  `,
});

const suggestNursesFlow = ai.defineFlow(
  {
    name: 'suggestNursesFlow',
    inputSchema: SuggestNursesInputSchema,
    outputSchema: SuggestNursesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
