import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const OG_SIZE = { width: 1200, height: 630 };

let cachedLogoDataUrl = null;

async function getLogoDataUrl() {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  const logoBuffer = await readFile(join(process.cwd(), 'public', 'assets', 'logo.png'));
  cachedLogoDataUrl = `data:image/png;base64,${logoBuffer.toString('base64')}`;
  return cachedLogoDataUrl;
}

export async function createSchoolOgImage({
  eyebrow = 'Est. 2005 · Mahendranagar, Kanchanpur',
  title = 'Global Academy Secondary School',
  subtitle = 'Empowering Minds, Shaping Future Leaders · Montessori to Grade 10 (SEE)',
} = {}) {
  const logoSrc = await getLogoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          background: 'linear-gradient(135deg, #5d093c 0%, #961162 52%, #7a0e4e 100%)',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          position: 'relative',
        }}
      >
        {/* Top Row: Brand Crest + Eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                width: '84px',
                height: '84px',
                borderRadius: '999px',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
              }}
            >
              <img src={logoSrc} width={70} height={70} style={{ objectFit: 'contain' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.01em' }}>
                Global Academy
              </span>
              <span
                style={{
                  fontSize: '15px',
                  fontWeight: 700,
                  color: '#f2d16b',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  marginTop: '4px',
                }}
              >
                Secondary School
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.14)',
              border: '1px solid rgba(242, 209, 107, 0.45)',
              color: '#f6de8f',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </div>
        </div>

        {/* Center Title & Subtitle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '980px' }}>
          <div
            style={{
              fontSize: title.length > 42 ? '52px' : '60px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#ffffff',
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: '26px',
              lineHeight: 1.4,
              color: '#f4d9e8',
              fontWeight: 400,
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.2)',
            paddingTop: '22px',
            fontSize: '19px',
            color: '#f6de8f',
            fontWeight: 600,
          }}
        >
          <span>globalacademy.edu.np</span>
          <span>Bhimdatta Municipality, Mahendranagar · +977-99-524838</span>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
