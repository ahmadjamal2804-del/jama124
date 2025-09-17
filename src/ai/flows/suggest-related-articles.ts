'use server';

/**
 * @fileOverview A flow to suggest related articles based on the content of the current article.
 *
 * - suggestRelatedArticles - A function that suggests related articles.
 * - SuggestRelatedArticlesInput - The input type for the suggestRelatedArticles function.
 * - SuggestRelatedArticlesOutput - The return type for the suggestRelatedArticles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedArticlesInputSchema = z.object({
  articleContent: z.string().describe('The content of the current article.'),
  currentArticleTitle: z.string().describe('The title of the current article.'),
});
export type SuggestRelatedArticlesInput = z.infer<typeof SuggestRelatedArticlesInputSchema>;

const SuggestRelatedArticlesOutputSchema = z.object({
  relatedArticles: z
    .array(z.string())
    .describe('A list of titles of related articles.'),
});
export type SuggestRelatedArticlesOutput = z.infer<typeof SuggestRelatedArticlesOutputSchema>;

export async function suggestRelatedArticles(
  input: SuggestRelatedArticlesInput
): Promise<SuggestRelatedArticlesOutput> {
  return suggestRelatedArticlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedArticlesPrompt',
  input: {schema: SuggestRelatedArticlesInputSchema},
  output: {schema: SuggestRelatedArticlesOutputSchema},
  prompt: `You are a blog content curator. Given the content of the current article and its title, suggest three other related articles from the blog that the reader might be interested in.  Return ONLY the titles of the articles.

Article Title: {{{currentArticleTitle}}}
Article Content: {{{articleContent}}}`,
});

const suggestRelatedArticlesFlow = ai.defineFlow(
  {
    name: 'suggestRelatedArticlesFlow',
    inputSchema: SuggestRelatedArticlesInputSchema,
    outputSchema: SuggestRelatedArticlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
