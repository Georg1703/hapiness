import { defineConfig, fontProviders } from 'astro/config';

const subsets = ['latin', 'latin-ext', 'cyrillic'];

export default defineConfig({
  site: 'https://happiness.mgtech.md',
  // Only the weights/styles styles.css uses: Jost has no italics, Cormorant has no 500.
  fonts: [
    { provider: fontProviders.google(), name: 'Jost', cssVariable: '--font-sans', weights: ['300', '400', '500'], styles: ['normal'], subsets },
    { provider: fontProviders.google(), name: 'Cormorant Garamond', cssVariable: '--font-serif', weights: ['300', '400'], styles: ['normal', 'italic'], subsets },
  ],
});
