import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writeups = defineCollection({
	loader: glob({ base: './src/content/writeups', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		category: z.enum(['Cloud', 'AppSec', 'CTF', 'DevOps']),
		tags: z.array(z.string()).default([]),
	}),
});

export const collections = { writeups };