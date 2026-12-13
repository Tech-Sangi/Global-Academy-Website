export default function manifest() {
  return {
    name: 'Global Academy Secondary School',
    short_name: 'Global Academy',
    description:
      'Global Academy Secondary School in Mahendranagar, Kanchanpur, Nepal. Premier English-medium co-educational school offering Montessori to Grade 10 (SEE) since 2005.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fafafa',
    theme_color: '#961162',
    lang: 'en-NP',
    icons: [
      {
        src: '/assets/logo.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable',
      },
    ],
  };
}
