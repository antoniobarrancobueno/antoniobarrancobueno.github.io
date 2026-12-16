import type { Project, Publication } from './content';
import { asset } from './media';

// Local files named after the Instagram shortcode are bundled without contacting Instagram.
const files = import.meta.glob<string>('./pieces/*.{webp,jpg,mp4}', { eager: true, import: 'default', query: '?url' });

export function publicationMedia(post?: Publication) {
  const key = post?.platform === 'instagram' && post.url.match(/\/(?:p|reel)\/([\w-]+)\/?$/)?.[1];
  const base = key && `./pieces/${key}`;
  return {
    thumbnail: post?.thumbnail ? asset(post.thumbnail) : base ? files[base + '.webp'] || files[base + '.jpg'] : undefined,
    video: base ? files[base + '.mp4'] : undefined,
  };
}

export function pieceCount(project: Project) {
  return Number(Boolean(project.video)) + (project.clips?.length ?? 0)
    + (project.photos?.length ?? 0) + (project.publications?.length ?? 0);
}

export function projectMedia(project: Project) {
  const posts = project.publications?.map(publicationMedia);
  const clip = project.video ?? project.clips?.[0]?.file;
  return {
    cover: posts?.find(post => post.thumbnail)?.thumbnail ?? (project.cover && asset(project.cover)),
    preview: clip ? asset(clip) : posts?.find(post => post.video)?.video,
  };
}
