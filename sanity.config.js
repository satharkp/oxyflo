import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { contentStructure } from './src/studio/collections.js';
import { schemaTypes } from './src/studio/schemaTypes.js';

export default defineConfig({
  name: 'oxyflo',
  title: 'OxyFlo Website',
  // Sanity CLI loads this file directly in Node, where import.meta.env is absent.
  // The fallback keeps CLI schema publishing pointed at the current personal project.
  projectId: import.meta.env?.VITE_SANITY_PROJECT_ID || 'hsq2bjw9',
  dataset: import.meta.env?.VITE_SANITY_DATASET || 'production',
  basePath: '/studio',
  plugins: [structureTool({ title: 'Content', structure: contentStructure })],
  schema: { types: schemaTypes }
});
