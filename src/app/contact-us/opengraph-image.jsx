import { createSchoolOgImage, OG_SIZE } from '../../lib/ogImage';

export const alt = 'Contact Global Academy Secondary School';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return createSchoolOgImage({
    eyebrow: 'Get In Touch',
    title: 'Contact Global Academy',
    subtitle: 'Bhimdatta Municipality, Mahendranagar · Tel: 099-524838 / 524839 · info@globalacademy.edu.np',
  });
}
