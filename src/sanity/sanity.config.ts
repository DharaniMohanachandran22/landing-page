import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import post from './schemaTypes/post'
import navbar from './schemaTypes/navbar'
import hero from './schemaTypes/hero'
import featureCard from './schemaTypes/featureCard'

export const sanityConfig = defineConfig({
  name: 'default',
  title: 'landing-page',
  projectId: 'qg64mtds',
  dataset: 'production',
  basePath: '/admin',
  plugins: [structureTool(), visionTool()],
  schema: {
    types: [post, navbar, hero, featureCard],
  },
})
