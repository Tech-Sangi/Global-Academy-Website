import Link from 'next/link'
import Image from 'next/image'
import SEO from '../components/SEO'
import {
  ArrowRight,
  BookOpenText,
  GraduationCap,
  Library,
  MonitorSmartphone,
  Bus,
  Shield,
  Quote,
  Sparkles,
  Trophy,
  Award,
  Users,
  CheckCircle2,
  Building2,
} from 'lucide-react'

const whyGlobal = [
  {
    icon: Trophy,
    title: 'Excellence in Academics',
    text: 'Consistently ranked as a leading institution with a legacy of high-achieving board results.',
  },
  {
    icon: Sparkles,
    title: 'Holistic Development',
    text: 'Rich extracurricular programs including sports, culture, and arts for a balanced growth.',
  },
  {
    icon: GraduationCap,
    title: 'Expert Faculty',
    text: 'Dedicated team of highly qualified and experienced educators committed to student success.',
  },
]

const schoolFeatures = [
  { icon: BookOpenText, title: 'Modern Classrooms', text: 'Smart, well-ventilated, and digitally equipped learning spaces.' },
  { icon: Library, title: 'Knowledge Center', text: 'Extensive library with reference books and quiet study areas.' },
  { icon: MonitorSmartphone, title: 'Tech & Science Labs', text: 'Dedicated science and computer laboratories for hands-on learning.' },
  { icon: Bus, title: 'Safe Transport', text: 'Reliable school transportation services across Mahendranagar.' },
  { icon: Shield, title: 'Secure Campus', text: 'CCTV surveillance and dedicated staff ensuring student safety.' },
  { icon: Users, title: 'Vibrant Community', text: 'A supportive and inclusive environment fostering peer learning.' },
]

const campusStats = [
  { value: '2005', label: 'Established in Mahendranagar' },
  { value: '20+ Years', label: 'Legacy of Educational Leadership' },
  { value: 'Montessori – 10', label: 'Complete Schooling Journey' },
  { value: 'Dubai 2024', label: 'International Education Award' },
]

const academicLevels = [
  {
    stage: 'Pre-Primary',
    grades: 'Montessori – UKG',
    description: 'Play-based, sensory-rich early childhood foundation focused on curiosity, phonics, and social confidence.',
  },
  {
    stage: 'Primary Level',
    grades: 'Grades 1 – 5',
    description: 'Strong fundamentals in English, Mathematics, Science, Nepali, and Social Studies with interactive activities.',
  },
  {
    stage: 'Lower Secondary',
    grades: 'Grades 6 – 8',
    description: 'Concept-driven learning with laboratory practicals, computer literacy, and BLE examination readiness.',
  },
  {
    stage: 'Secondary (SEE)',
    grades: 'Grades 9 – 10',
    description: 'Focused academic mentoring, regular assessments, and proven preparation for SEE board excellence.',
  },
]

function HomePage() {
  return (
    <div className="home-modern page-transition">
      <SEO
        title="Best Secondary School in Mahendranagar"
        description="Global Academy Secondary School is the premier educational institution in Mahendranagar, Kanchanpur. Offering Montessori to Grade 10 with a focus on academic excellence, innovation, and holistic student development."
      />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-tag">
              <span>Leading Nepal&apos;s Education <span className="hero-tag-year">Since 2005</span></span>
            </div>
            <h1>
              Empowering Minds,<br />
              <span className="text-gradient">Shaping Future Leaders.</span>
            </h1>
            <p>
              Providing world-class education in Mahendranagar, Kanchanpur. We combine academic brilliance with holistic growth to prepare students for a changing world.
            </p>
            <div className="btn-group">
              <Link href="/admission" className="cta-btn">
                Apply for Admission <ArrowRight size={18} />
              </Link>
              <Link href="/who-we-are" className="btn-secondary-custom">
                Discover Global
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-img-wrap">
              <Image
                src="/assets/school-watercolor.jpg"
                alt="Global Academy Secondary School Campus Illustration"
                width={900}
                height={600}
                priority
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED CAMPUS STATS BAR */}
      <section aria-label="School highlights" className="ga-stats-strip">
        <div className="container">
          <div className="ga-stats-grid">
            {campusStats.map((stat, idx) => (
              <div key={idx} className="ga-stat-item">
                <strong className="ga-stat-value">{stat.value}</strong>
                <span className="ga-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPAL MESSAGE */}
      <section className="principal-section">
        <div className="container principal-grid">
          <div className="principal-visual">
            <div className="principal-img-wrap">
              <Image
                src="/principal-portrait.png"
                alt="Principal Mr. Surendra Raj Ojha"
                width={520}
                height={620}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <div className="principal-badge">
              <strong style={{ display: 'block' }}>20+ Years</strong>
              <span style={{ fontSize: '0.875rem' }}>of Educational Leadership</span>
            </div>
          </div>
          <div className="principal-content">
            <Quote size={64} className="quote-icon" aria-hidden="true" />
            <h2>Message from the <span className="text-gradient">Principal&apos;s Desk</span></h2>
            <div className="principal-text">
              <p>
                Welcome to Global Academy. Since 2005, we have been committed to providing a transformative educational experience. Our focus is not just on academic results, but on building character and preparing students for the challenges of a modern world.
              </p>
              <p>
                We believe in a partnership between the school, students, and parents to create an environment where every child can excel. Excellence at Global is not a goal—it is our way of life.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ marginBottom: '0.25rem' }}>Mr. Surendra Raj Ojha</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--brand)', fontWeight: '600' }}>Principal, Global Academy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="ga-section-subtitle" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--brand)', fontWeight: '700', fontSize: '0.75rem' }}>Our Distinction</span>
            <h2>Why Choose Global Academy?</h2>
          </div>
          <div className="feature-grid">
            {whyGlobal.map((item, idx) => (
              <div key={idx} className="feature-card hover-lift">
                <div className="feature-icon-box">
                  <item.icon size={28} />
                </div>
                <h3>{item.title}</h3>
                <p style={{ color: 'var(--text-soft)', marginTop: '0.75rem', lineHeight: '1.6' }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMIC PROGRAMS PREVIEW */}
      <section className="ga-section" style={{ padding: '5.5rem 0', backgroundColor: 'var(--surface)' }}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
            <div>
              <span className="ga-section-subtitle" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--brand)', fontWeight: '700', fontSize: '0.75rem' }}>Curriculum</span>
              <h2>Academic Programs (Montessori – Grade 10)</h2>
            </div>
            <Link href="/academic-program" className="btn-secondary-custom" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              Full Curriculum <ArrowRight size={16} />
            </Link>
          </div>
          <div className="ga-programs-grid">
            {academicLevels.map((level, idx) => (
              <div key={idx} className="ga-program-card">
                <span className="ga-program-badge">{level.grades}</span>
                <h3>{level.stage}</h3>
                <p>{level.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES GRID */}
      <section className="ga-section" style={{ padding: '6rem 0' }}>
        <div className="container">
          <div className="section-header">
            <span className="ga-section-subtitle" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--brand)', fontWeight: '700', fontSize: '0.75rem' }}>School Life</span>
            <h2>Campus Facilities &amp; Support</h2>
          </div>
          <div className="ga-grid-3">
            {schoolFeatures.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1.25rem', padding: '1.5rem', borderRadius: 'var(--radius-md)', background: 'white', border: '1px solid var(--line)' }}>
                <div style={{ color: 'var(--brand)', marginTop: '0.25rem' }}>
                  <item.icon size={22} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.5rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-soft)', lineHeight: '1.5' }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & HALL OF FAME */}
      <section className="ga-section" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="ga-section-subtitle" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--brand)', fontWeight: '700', fontSize: '0.75rem' }}>Hall of Fame</span>
            <h2>Our Proud Achievements</h2>
            <p style={{ color: 'var(--text-soft)', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' }}>Recognized globally and locally for our persistent dedication to excellence in education, infrastructure, and student development.</p>
          </div>
          <div className="ga-grid-auto">
            {/* Achievement 1 */}
            <div className="hover-lift glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--line)', background: 'white' }}>
              <div style={{ height: '220px', overflow: 'hidden', backgroundColor: 'var(--bg-subtle)', position: 'relative' }}>
                <Image src="/assets/award-innovation.png" alt="Innovation in Education Award" fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'contain' }} />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--brand)' }}>
                  <Award size={18} /> <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>International Award</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Innovation in Education</h3>
                <p style={{ color: 'var(--text-soft)', fontSize: '0.875rem', lineHeight: '1.5' }}>Global Academy Sec. School was honored with the &quot;Innovation in Education Award&quot; at the Exito International Awards Dubai 2024.</p>
              </div>
            </div>

            {/* Achievement 2 */}
            <div className="hover-lift glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--line)', background: 'white' }}>
              <div style={{ height: '220px', overflow: 'hidden', backgroundColor: 'var(--bg-subtle)', position: 'relative' }}>
                <Image src="/assets/award-see-yogesh.jpg" alt="SEE Topper Yogesh Bokati" fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--brand)' }}>
                  <Trophy size={18} /> <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Academic Excellence</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Sudurpaschim SEE Topper</h3>
                <p style={{ color: 'var(--text-soft)', fontSize: '0.875rem', lineHeight: '1.5' }}>Proud of our student, Yogesh Bokati, for securing the top position in the Sudurpaschim Province SEE Examinations.</p>
              </div>
            </div>

            {/* Achievement 3 */}
            <div className="hover-lift glass" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--line)', background: 'white' }}>
              <div style={{ height: '220px', overflow: 'hidden', backgroundColor: 'var(--bg-subtle)', position: 'relative' }}>
                <Image src="/assets/award-principal.png" alt="Most Innovative Principal of the Year" fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'contain' }} />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--brand)' }}>
                  <Sparkles size={18} /> <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Leadership</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Innovative Principal Award</h3>
                <p style={{ color: 'var(--text-soft)', fontSize: '0.875rem', lineHeight: '1.5' }}>Our Founder Principal, Mr. Surendra Raj Ojha, was awarded &quot;Most Innovative Principal of the Year&quot; in Dubai 2024.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REAL CAMPUS & LEGACY SHOWCASE */}
      <section className="ga-section" style={{ padding: '5.5rem 0 6rem' }}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
            <div>
              <span className="ga-section-subtitle" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--brand)', fontWeight: '700', fontSize: '0.75rem' }}>Our Campus &amp; Legacy</span>
              <h2>Life at Global Academy</h2>
            </div>
            <Link href="/gallery" className="btn-secondary-custom" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              View Photo Gallery <ArrowRight size={16} />
            </Link>
          </div>
          <div className="ga-grid-2">
            <div className="ga-campus-card">
              <div className="ga-campus-img-wrap">
                <Image
                  src="/assets/hero-school-actual.jpg"
                  alt="Global Academy Secondary School Campus Building in Mahendranagar"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="ga-campus-caption">
                <div className="ga-campus-meta">
                  <Building2 size={16} />
                  <span>Bhimdatta Municipality, Mahendranagar</span>
                </div>
                <h3>Our Campus in Mahendranagar</h3>
                <p>A peaceful, purpose-built learning environment serving families across Kanchanpur since 2005.</p>
              </div>
            </div>

            <div className="ga-campus-card">
              <div className="ga-campus-img-wrap">
                <Image
                  src="/assets/batch-2075.png"
                  alt="Global Academy 9th SEE Batch Students"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                />
              </div>
              <div className="ga-campus-caption">
                <div className="ga-campus-meta">
                  <CheckCircle2 size={16} />
                  <span>SEE &amp; SLC Alumni Legacy</span>
                </div>
                <h3>Graduating Batches &amp; Achievements</h3>
                <p>Decades of proud graduates excelling in medicine, engineering, nursing, and leadership worldwide.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: '6rem 0', background: 'var(--brand-dark)', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <h2 style={{ color: 'white', fontSize: '3rem', marginBottom: '1.5rem' }}>Start Your Journey Today</h2>
          <p style={{ fontSize: '1.25rem', opacity: 0.85, marginBottom: '3rem' }}>
            Admissions are now open for the upcoming academic session. Join the Global family and give your future the best start.
          </p>
          <div className="btn-group" style={{ justifyContent: 'center' }}>
            <Link href="/admission" className="cta-btn" style={{ background: 'white', color: 'var(--brand-dark)' }}>
              Explore Admissions
            </Link>
            <Link href="/contact-us" className="btn-outline" style={{ border: '1px solid rgba(255,255,255,0.35)', color: 'white', textDecoration: 'none', padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', fontWeight: '600' }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
