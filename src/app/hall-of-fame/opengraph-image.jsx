import { createSchoolOgImage, OG_SIZE } from '../../lib/ogImage';

export const alt = 'Hall of Fame — Global Academy Secondary School Alumni';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return createSchoolOgImage({
    eyebrow: 'Distinguished Alumni',
    title: 'Hall of Fame & Student Success',
    subtitle: 'Celebrating Sudurpaschim SEE Toppers, MBBS scholars, and global healthcare leaders.',
  });
}
