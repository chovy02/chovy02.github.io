import rss from '@astrojs/rss';
import { site } from '../site';
import { getNotes, url } from '../utils';

export async function GET(context) {
  return rss({
    title: `Blog của ${site.name}`,
    description: site.description,
    site: new URL(url('/'), context.site),
    items: (await getNotes()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: url(`/blog/${id}/`),
    })),
  });
}
