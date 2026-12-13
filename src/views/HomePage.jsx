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
    text: 'Rich extracurricular programs including sports, culture, and arts for balanced growth.',
  },
  {
    icon: GraduationCap,
    title: 'Expert Faculty',
    text: 'Dedicated team of highly qualified and experienced educators committed to student success.',
  },
]

const schoolFeatures = [
  { icon: BookOpenText, title: 'Modern Classrooms', text: 'Well-ventilated, bright, and digitally equipped learning spaces.' },
  { icon: Library, title: 'Knowledge Center', text: 'Extensive library with reference books and quiet study areas.' },
  { icon: MonitorSmartphone, title: 'Tech & Science Labs', text: 'Dedicated science and computer laboratories for hands-on learning.' },
  { icon: Bus, title: 'Safe Transport', text: 'Reliable school transportation services across Mahendranagar.' },
  { icon: Shield, title: 'Secure Campus', text: 'CCTV surveillance and dedicated staff ensuring student safety.' },
  { icon: Users, title: 'Vibrant Community', text: 'A supportive and inclusive environment fostering peer learning.' },
]

const campusStats = [
  { value: '2005', label: 'Established' },
  { value: '20+ Yrs', label: 'Leadership' },
  { value: 'Montessori–10', label: 'All Grades' },
  { value: 'Dubai 2024', label: 'Global Award' },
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
              Providing quality education in Mahendranagar, Kanchanpur. We combine academic brilliance with holistic growth to prepare students for a changing world.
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
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 'var(--radius-lg)' }}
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
                height={520}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div className="principal-badge">
              <strong>20+ Years</strong>
              <span>of Educational Leadership</span>
            </div>
          </div>
          <div className="principal-content">
            <Quote size={48} className="quote-icon" aria-hidden="true" />
            <h2>Message from the <span className="text-gradient">Principal&apos;s Desk</span></h2>
            <div className="principal-text">
              <p>
                Welcome to Global Academy. Since 2005, we have been committed to providing a transformative educational experience. Our focus is not just on academic results, but on building character and preparing students for the challenges of a modern world.
              </p>
              <p>
                We believe in a partnership between the school, students, and parents to create an environment where every child can excel. Excellence at Global is not a goal—it is our way of life.
              </p>
              <div className="principal-signature">
                <h4>Mr. Surendra Raj Ojha</h4>
                <p>Principal, Global Academy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="ga-section-eyebrow">Our Distinction</span>
            <h2>Why Choose Global Academy?</h2>
          </div>
          <div className="feature-grid">
            {whyGlobal.map((item, idx) => (
              <div key={idx} className="feature-card">
                <div className="feature-icon-box">
                  <item.icon size={26} />
                </div>
                <div className="feature-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMIC PROGRAMS PREVIEW */}
      <section className="ga-home-band ga-home-band-white">
        <div className="container">
          <div className="ga-band-header">
            <div>
              <span className="ga-section-eyebrow">Curriculum</span>
              <h2>Academic Programs (Montessori – Grade 10)</h2>
            </div>
            <Link href="/academic-program" className="btn-secondary-custom">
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
      <section className="ga-home-band">
        <div className="container">
          <div className="section-header">
            <span className="ga-section-eyebrow">School Life</span>
            <h2>Campus Facilities &amp; Support</h2>
          </div>
          <div className="ga-grid-3">
            {schoolFeatures.map((item, idx) => (
              <div key={idx} className="ga-facility-card">
                <div className="ga-facility-icon">
                  <item.icon size={22} />
                </div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & HALL OF FAME */}
      <section className="ga-home-band ga-home-band-subtle">
        <div className="container">
          <div className="section-header">
            <span className="ga-section-eyebrow">Hall of Fame</span>
            <h2>Our Proud Achievements</h2>
            <p className="ga-section-lead">
              Recognized globally and locally for our persistent dedication to excellence in education, infrastructure, and student development.
            </p>
          </div>
          <div className="ga-achievements-grid">
            {/* Achievement 1 */}
            <div className="ga-achievement-card">
              <div className="ga-achievement-media">
                <Image src="/assets/award-innovation.png" alt="Innovation in Education Award" fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'contain' }} />
              </div>
              <div className="ga-achievement-body">
                <div className="ga-achievement-tag">
                  <Award size={16} /> <span>International Award</span>
                </div>
                <h3>Innovation in Education</h3>
                <p>Global Academy Sec. School was honored with the &quot;Innovation in Education Award&quot; at the Exito International Awards Dubai 2024.</p>
              </div>
            </div>

            {/* Achievement 2 */}
            <div className="ga-achievement-card">
              <div className="ga-achievement-media">
                <Image src="/assets/award-see-yogesh.jpg" alt="SEE Topper Yogesh Bokati" fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover', objectPosition: 'top' }} />
              </div>
              <div className="ga-achievement-body">
                <div className="ga-achievement-tag">
                  <Trophy size={16} /> <span>Academic Excellence</span>
                </div>
                <h3>Sudurpaschim SEE Topper</h3>
                <p>Proud of our student, Yogesh Bokati, for securing the top position in the Sudurpaschim Province SEE Examinations.</p>
              </div>
            </div>

            {/* Achievement 3 */}
            <div className="ga-achievement-card">
              <div className="ga-achievement-media">
                <Image src="/assets/award-principal.png" alt="Most Innovative Principal of the Year" fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'contain' }} />
              </div>
              <div className="ga-achievement-body">
                <div className="ga-achievement-tag">
                  <Sparkles size={16} /> <span>Leadership</span>
                </div>
                <h3>Innovative Principal Award</h3>
                <p>Our Founder Principal, Mr. Surendra Raj Ojha, was awarded &quot;Most Innovative Principal of the Year&quot; in Dubai 2024.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REAL CAMPUS & LEGACY SHOWCASE */}
      <section className="ga-home-band ga-home-band-white">
        <div className="container">
          <div className="ga-band-header">
            <div>
              <span className="ga-section-eyebrow">Our Campus &amp; Legacy</span>
              <h2>Life at Global Academy</h2>
            </div>
            <Link href="/gallery" className="btn-secondary-custom">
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
      <section className="ga-final-cta">
        <div className="container ga-final-cta-inner">
          <h2>Start Your Journey Today</h2>
          <p>
            Admissions are now open for the upcoming academic session. Join the Global family and give your future the best start.
          </p>
          <div className="btn-group ga-final-cta-actions">
            <Link href="/admission" className="cta-btn ga-cta-white">
              Explore Admissions
            </Link>
            <Link href="/contact-us" className="ga-cta-outline-white">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
