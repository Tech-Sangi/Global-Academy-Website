import { createSchoolOgImage, OG_SIZE } from '../../lib/ogImage';

export const alt = 'Admissions Open — Global Academy Secondary School';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return createSchoolOgImage({
    eyebrow: 'Admissions Open',
    title: 'Join Global Academy Secondary School',
    subtitle: 'Simple 3-Step Admission Process · Montessori to Grade 10 (SEE) in Mahendranagar',
  });
}
