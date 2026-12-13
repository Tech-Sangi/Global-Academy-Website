import { createSchoolOgImage, OG_SIZE } from '../../lib/ogImage';

export const alt = 'News & Events — Global Academy Secondary School';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return createSchoolOgImage({
    eyebrow: 'Latest Updates',
    title: 'News, Notices & School Events',
    subtitle: 'Stay connected with official announcements and campus activities in Mahendranagar.',
  });
}
