import { getCollection } from 'astro:content';

/** Đường dẫn nội bộ, đúng cả khi trang nằm trong thư mục con (user.github.io/blog). */
export const url = (path: string) =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');

export const formatDate = (date: Date) =>
  date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** "Học máy" thành "hoc-may" để dùng trong đường dẫn. */
export const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\+/g, 'p')
    .replace(/#/g, 'sharp')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Mới nhất trước. Bài có `draft: true` chỉ hiện khi chạy `npm run dev`. */
export const getNotes = async () =>
  (await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

export const getProjects = async () =>
  (await getCollection('projects')).sort((a, b) => b.data.year - a.data.year);
