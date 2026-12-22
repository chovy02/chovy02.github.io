import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import katex from 'katex';

// Biến $...$ và $$...$$ trong Markdown thành công thức toán.
const renderMath = (displayMode) => (node, ctx) => {
  ctx.replaceNode(node, {
    type: 'html',
    value: katex.renderToString(node.value, { displayMode, throwOnError: false }),
  });
};

// `site` và `base` được GitHub Actions tự điền khi deploy (.github/workflows/deploy.yml).
export default defineConfig({
  site: 'http://localhost:4321',
  markdown: {
    processor: satteri({
      features: { math: true },
      mdastPlugins: [{ name: 'katex', math: renderMath(true), inlineMath: renderMath(false) }],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light-dark()',
    },
  },
});
