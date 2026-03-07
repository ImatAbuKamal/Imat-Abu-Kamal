'use server';
/**
 * @fileOverview An AI assistant that suggests content for registration form fields.
 *
 * - suggestRegistrationFormContent - A function that handles the content suggestion process.
 * - SuggestRegistrationFormContentInput - The input type for the suggestRegistrationFormContent function.
 * - SuggestRegistrationFormContentOutput - The return type for the suggestRegistrationFormContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRegistrationFormContentInputSchema = z.object({
  registrationPurpose: z.string().describe('The purpose of the registration, e.g., "Web Development Workshop", "Consultation Service".'),
  userName: z.string().optional().describe('The name of the user registering.'),
  userEmail: z.string().email().optional().describe('The email of the user registering.'),
  userPhone: z.string().optional().describe('The phone number of the user registering.'),
  currentSubject: z.string().optional().describe('The current subject line entered by the user (if any).'),
  currentMessage: z.string().optional().describe('The current message content entered by the user (if any).'),
});
export type SuggestRegistrationFormContentInput = z.infer<typeof SuggestRegistrationFormContentInputSchema>;

const SuggestRegistrationFormContentOutputSchema = z.object({
  suggestedSubject: z.string().describe('A suggested subject line for the registration form.'),
  suggestedMessage: z.string().describe('A suggested message body for the registration form.'),
});
export type SuggestRegistrationFormContentOutput = z.infer<typeof SuggestRegistrationFormContentOutputSchema>;

export async function suggestRegistrationFormContent(input: SuggestRegistrationFormContentInput): Promise<SuggestRegistrationFormContentOutput> {
  return registrationFormContentSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'registrationFormContentSuggestionPrompt',
  input: {schema: SuggestRegistrationFormContentInputSchema},
  output: {schema: SuggestRegistrationFormContentOutputSchema},
  prompt: `You are an AI assistant specialized in creating professional and concise content for registration forms.\nYour goal is to help users quickly and effectively communicate their intent.\nBased on the provided registration purpose and user details, suggest a professional subject line and a descriptive message for a registration form.\n\nIf the user has already provided a subject or message, try to improve upon it or offer an alternative, while keeping their original intent in mind.\n\nRegistration Purpose: {{{registrationPurpose}}}\n{{#if userName}}User Name: {{{userName}}}{{/if}}\n{{#if userEmail}}User Email: {{{userEmail}}}{{/if}}\n{{#if userPhone}}User Phone: {{{userPhone}}}{{/if}}\n{{#if currentSubject}}Current Subject: {{{currentSubject}}}{{/if}}\n{{#if currentMessage}}Current Message: {{{currentMessage}}}{{/if}}\n\nPlease provide suggestions for a 'subject' and 'message' field. The output should be a JSON object with 'suggestedSubject' and 'suggestedMessage' keys.`,
});

const registrationFormContentSuggestionFlow = ai.defineFlow(
  {
    name: 'registrationFormContentSuggestionFlow',
    inputSchema: SuggestRegistrationFormContentInputSchema,
    outputSchema: SuggestRegistrationFormContentOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
