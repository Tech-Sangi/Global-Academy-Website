import { createSchoolOgImage, OG_SIZE } from '../lib/ogImage';

export const alt = 'Global Academy Secondary School — Mahendranagar, Kanchanpur';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return createSchoolOgImage({
    eyebrow: 'Est. 2005 · Mahendranagar, Kanchanpur',
    title: 'Empowering Minds, Shaping Future Leaders.',
    subtitle: 'Premier English-Medium School (Montessori to Grade 10 SEE) · Exito Dubai 2024 Award Winner',
  });
}
