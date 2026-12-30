// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

import expressiveCode from "astro-expressive-code";

// https://astro.build/config
export default defineConfig({
    site: "https://kevindwi.github.io",
    vite: {
        plugins: [tailwindcss()],
    },
    integrations: [expressiveCode({
        themes: ['material-theme-darker', 'ayu-dark', 'gruvbox-dark-hard', 'solarized-light'],
        
    }), mdx(), sitemap()],
    markdown: {
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
    },
});
