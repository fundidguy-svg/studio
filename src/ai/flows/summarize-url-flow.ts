'use server';
/**
 * @fileOverview An AI flow to summarize a web page from a URL.
 *
 * - summarizeUrl - A function that takes a URL and returns a summary.
 * - SummarizeUrlInput - The input type for the summarizeUrl function.
 * - SummarizeUrlOutput - The return type for the summarizeUrl function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const SummarizeUrlInputSchema = z.object({
  url: z.string().url().describe('The URL of the web page to summarize.'),
});
export type SummarizeUrlInput = z.infer<typeof SummarizeUrlInputSchema>;

const SummarizeUrlOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the web page content.'),
});
export type SummarizeUrlOutput = z.infer<typeof SummarizeUrlOutputSchema>;

// Helper function to fetch and clean page content.
async function fetchAndCleanContent(url: string): Promise<string> {
  try {
    const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!response.ok) {
      return `Error: Could not fetch the page. Status code: ${response.status}`;
    }
    const html = await response.text();
    // Crude way to remove HTML tags and extra whitespace.
    // In a production app, use a proper library like Cheerio or JSDOM.
    const textContent = html
      .replace(/<style[^>]*>.*<\/style>/gs, ' ')
      .replace(/<script[^>]*>.*<\/script>/gs, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Limit content size to avoid overly large prompts.
    return textContent.substring(0, 15000);
  } catch (e) {
    console.error(`Failed to fetch or process URL: ${url}`, e);
    return 'Error: Could not retrieve content from the specified URL. The site may be down or blocking automated requests.';
  }
}

export async function summarizeUrl(input: SummarizeUrlInput): Promise<SummarizeUrlOutput> {
  return summarizeUrlFlow(input);
}

const summaryPrompt = ai.definePrompt({
    name: 'summarizeUrlPrompt',
    input: { schema: z.object({ url: z.string(), content: z.string() }) },
    output: { schema: SummarizeUrlOutputSchema },
    prompt: `You are a helpful assistant that summarizes web pages.
    
    Analyze the following text content from the URL: {{{url}}}
    
    Provide a concise summary that captures the main points of the page.
    
    Content:
    "{{{content}}}"
    `,
});

const summarizeUrlFlow = ai.defineFlow(
  {
    name: 'summarizeUrlFlow',
    inputSchema: SummarizeUrlInputSchema,
    outputSchema: SummarizeUrlOutputSchema,
  },
  async ({url}) => {
    const content = await fetchAndCleanContent(url);
    if (content.startsWith('Error:')) {
        return { summary: content };
    }
    
    const {output} = await summaryPrompt({url, content});
    return output!;
  }
);
