'use server';

/**
 * @fileOverview A simulated email sending service.
 *
 * - sendEmail - A function that simulates sending an email.
 * - SendEmailInput - The input type for the sendEmail function.
 * - SendEmailOutput - The return type for the sendEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SendEmailInputSchema = z.object({
  to: z.string().email().describe('The email address of the recipient.'),
  subject: z.string().describe('The subject line of the email.'),
  body: z.string().describe('The HTML body of the email.'),
});
export type SendEmailInput = z.infer<typeof SendEmailInputSchema>;

const SendEmailOutputSchema = z.object({
  success: z.boolean().describe('Whether the email was sent successfully.'),
  message: z.string().describe('A message indicating the status of the email.'),
});
export type SendEmailOutput = z.infer<typeof SendEmailOutputSchema>;

export async function sendEmail(input: SendEmailInput): Promise<SendEmailOutput> {
  // In a real application, this would integrate with an email sending service
  // like SendGrid, Mailgun, or AWS SES.
  // For this demo, we will just log the email to the console and return success.
  console.log('----- SIMULATING EMAIL -----');
  console.log(`To: ${input.to}`);
  console.log(`Subject: ${input.subject}`);
  console.log('Body:', input.body.substring(0, 100) + '...');
  console.log('--------------------------');
  
  return sendEmailFlow(input);
}


const prompt = ai.definePrompt({
  name: 'sendEmailPrompt',
  input: { schema: SendEmailInputSchema },
  output: { schema: SendEmailOutputSchema },
  prompt: `You are a mock email sending service. You have received a request to send an email. Acknowledge the request and return a success status.

Email Details:
- To: {{{to}}}
- Subject: {{{subject}}}

Your task is to return a JSON object indicating that the email was sent successfully. Set "success" to true and provide a confirmation message.`,
});

const sendEmailFlow = ai.defineFlow(
  {
    name: 'sendEmailFlow',
    inputSchema: SendEmailInputSchema,
    outputSchema: SendEmailOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
