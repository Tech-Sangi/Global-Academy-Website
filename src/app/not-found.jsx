import Link from 'next/link'

export const metadata = {
  title: 'Page Not Found | Global Academy Secondary School',
  description: 'The page you are looking for could not be found. Return to the Global Academy Secondary School homepage.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="page-transition" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center', padding: '6rem 1rem' }}>
        <div style={{
          fontSize: '7rem',
          fontWeight: '800',
          background: 'linear-gradient(135deg, var(--brand), var(--brand-light))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1,
          marginBottom: '1.5rem',
          fontFamily: "'Lora', Georgia, serif",
        }}>
          404
        </div>

        <h1 style={{
          fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
          marginBottom: '1rem',
          color: 'var(--text)',
        }}>
          Page Not Found
        </h1>

        <p style={{
          color: 'var(--text-soft)',
          fontSize: '1.1rem',
          maxWidth: '500px',
          margin: '0 auto 2.5rem',
          lineHeight: '1.7',
        }}>
          Sorry, we could not find the page you are looking for. It may have been moved or does not exist.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="cta-btn">
            Back to Home
          </Link>
          <Link href="/contact-us" className="btn-secondary-custom">
            Contact Us
          </Link>
        </div>

        <div style={{
          marginTop: '4rem',
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
        }}>
          {[
            { label: 'Admission', href: '/admission' },
            { label: 'Gallery', href: '/gallery' },
            { label: 'Hall of Fame', href: '/hall-of-fame' },
            { label: 'News & Events', href: '/news-and-updates' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                color: 'var(--brand)',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.95rem',
                borderBottom: '1px solid transparent',
                transition: 'border-color 0.2s',
                paddingBottom: '2px',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
