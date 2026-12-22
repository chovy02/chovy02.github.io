import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { slug } from 'github-slugger';
import katex from 'katex';

// Biến $...$ và $$...$$ trong Markdown thành công thức toán.
const renderMath = (displayMode) => (node, ctx) => {
  ctx.replaceNode(node, {
    type: 'html',
    value: katex.renderToString(node.value, { displayMode, throwOnError: false }),
  });
};

// Đổi link giữa các bài (kiểu Obsidian: "ten-bai.md#Tiêu đề") thành đường dẫn trên trang.
const linkNotes = (node, ctx) => {
  const match = /^(?![a-z][a-z\d+.-]*:|\/)([^?#]+)\.md(?:#(.*))?$/i.exec(node.url);
  if (!match) return;
  const [path, heading] = match.slice(1).map((part) => part && decodeURI(part));
  const target = path
    .split('/')
    .map((part) => (/^\.+$/.test(part) ? part : slug(part)))
    .join('/');
  ctx.setProperty(node, 'url', `../${target}/${heading ? `#${slug(heading)}` : ''}`);
};

// Trang chính là file HTML thuần public/index.html. Khi chạy `npm run dev`,
// Astro không tự trả file này cho địa chỉ "/", nên cần chỉ đường cho nó.
const htmlHome = {
  name: 'html-home',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use((req, _res, next) => {
        if (/^\/(\?|$)/.test(req.url)) req.url = '/index.html';
        next();
      });
    },
  },
};

// `site` và `base` được GitHub Actions tự điền khi deploy (.github/workflows/deploy.yml).
export default defineConfig({
  site: 'http://localhost:4321',
  integrations: [htmlHome],
  devToolbar: { enabled: false },
  markdown: {
    processor: satteri({
      features: { math: true },
      mdastPlugins: [
        { name: 'katex', math: renderMath(true), inlineMath: renderMath(false) },
        { name: 'note-links', link: linkNotes },
      ],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: 'light-dark()',
    },
  },
});
