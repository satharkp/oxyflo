import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { contentStructure, documentViews } from './src/studio/collections.js';
import { schemaTypes } from './src/studio/schemaTypes.js';

export function createConfig(Preview) {
  return defineConfig({
    name: 'oxyflo',
    title: 'OxyFlo Website',
    // The Sanity CLI loads the schema without browser-only views or Vite environment variables.
    projectId: import.meta.env?.VITE_SANITY_PROJECT_ID || 'hsq2bjw9',
    dataset: import.meta.env?.VITE_SANITY_DATASET || 'production',
    basePath: '/studio',
    document: { singletons: [{ schemaType: 'websiteSettings', documentId: 'websiteSettings' }] },
    plugins: [structureTool({
      title: 'Content',
      structure: S => contentStructure(S, Preview),
      defaultDocumentNode: (S, { schemaType }) => ['product', 'productCategory'].includes(schemaType)
        ? S.document().views(documentViews(S, Preview))
        : S.document()
    })],
    schema: { types: schemaTypes }
  });
}

export default createConfig();
