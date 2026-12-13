import { createSchoolOgImage, OG_SIZE } from '../../lib/ogImage';

export const alt = 'Photo Gallery — Global Academy Secondary School';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return createSchoolOgImage({
    eyebrow: 'School Life & Legacy',
    title: 'Photo Gallery & SEE Batches',
    subtitle: 'Explore campus milestones, graduating batches, and student life at Global Academy.',
  });
}
