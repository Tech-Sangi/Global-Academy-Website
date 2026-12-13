import Link from 'next/link'
import Image from 'next/image'
import SEO from '../components/SEO'
import ScrollReveal from '../components/ScrollReveal'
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
  MapPin,
} from 'lucide-react'

const whyGlobal = [
  {
    num: '01',
    icon: Trophy,
    title: 'Excellence in Academics',
    text: 'Consistently ranked as a leading institution with a legacy of high-achieving SEE board results.',
  },
  {
    num: '02',
    icon: Sparkles,
    title: 'Holistic Development',
    text: 'Rich extracurricular programs including sports, culture, debate, and arts for balanced growth.',
  },
  {
    num: '03',
    icon: GraduationCap,
    title: 'Expert Faculty',
    text: 'Dedicated team of qualified and experienced educators committed to every student’s success.',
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
  { value: '20+ Yrs', label: 'Educational Legacy' },
  { value: 'Montessori–10', label: 'Complete Schooling' },
  { value: 'Dubai 2024', label: 'Global Award' },
]

const academicLevels = [
  {
    stage: 'Pre-Primary',
    grades: 'Montessori – UKG',
    description: 'Play-based, sensory-rich early childhood foundation focused on curiosity, phonics, and social confidence.',
    focus: 'Play & Foundation',
  },
  {
    stage: 'Primary Level',
    grades: 'Grades 1 – 5',
    description: 'Strong fundamentals in English, Mathematics, Science, Nepali, and Social Studies with interactive activities.',
    focus: 'Core Literacy & Math',
  },
  {
    stage: 'Lower Secondary',
    grades: 'Grades 6 – 8',
    description: 'Concept-driven learning with laboratory practicals, computer literacy, and BLE examination readiness.',
    focus: 'STEM & Inquiry',
  },
  {
    stage: 'Secondary (SEE)',
    grades: 'Grades 9 – 10',
    description: 'Focused academic mentoring, regular assessments, and proven preparation for SEE board excellence.',
    focus: 'Board Excellence',
  },
]

function HomePage() {
  return (
    <div className="home-modern page-transition">
      <SEO
        title="Best Secondary School in Mahendranagar"
        description="Global Academy Secondary School is the premier educational institution in Mahendranagar, Kanchanpur. Offering Montessori to Grade 10 with a focus on academic excellence, innovation, and holistic student development."
      />

      {/* REDESIGNED HERO SECTION */}
      <section className="hero">
        <div className="hero-bg-mesh" aria-hidden="true" />
        <div className="hero-bg-grid" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-tag" aria-label="Leading Nepal's Education Since 2005 in Mahendranagar">
              <span className="hero-tag-dot" aria-hidden="true" />
              <span className="hero-tag-year">Est. 2005</span>
              <span className="hero-tag-text">Leading Nepal&apos;s Education</span>
              <span className="hero-tag-loc">
                <MapPin size={13} aria-hidden="true" /> Mahendranagar
              </span>
            </div>

            <h1>
              Empowering Minds,<br />
              <span className="text-gradient">Shaping Future Leaders.</span>
            </h1>

            <p>
              Providing quality English-medium education in Mahendranagar, Kanchanpur. We unite academic brilliance with holistic character development to prepare students for a changing world.
            </p>

            <div className="btn-group">
              <Link href="/admission" className="cta-btn">
                Apply for Admission <ArrowRight size={18} />
              </Link>
              <Link href="/who-we-are" className="btn-secondary-custom">
                Discover Global
              </Link>
            </div>

            <div className="hero-trust-row">
              <span><CheckCircle2 size={15} aria-hidden="true" /> Montessori – Grade 10</span>
              <span><CheckCircle2 size={15} aria-hidden="true" /> Sudurpaschim SEE Toppers</span>
              <span><CheckCircle2 size={15} aria-hidden="true" /> Dubai 2024 Award</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-glow" aria-hidden="true" />
            <div className="hero-showcase-frame">
              <Image
                src="/assets/school-watercolor.jpg"
                alt="Global Academy Secondary School Campus Illustration"
                width={900}
                height={600}
                priority
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 'calc(var(--radius-lg) - 2px)' }}
              />
              <div className="hero-float-badge hero-float-top">
                <Award size={18} className="hero-float-icon" aria-hidden="true" />
                <div>
                  <strong>Innovation Award</strong>
                  <span>Exito Dubai 2024</span>
                </div>
              </div>
              <div className="hero-float-badge hero-float-bottom">
                <GraduationCap size={18} className="hero-float-icon" aria-hidden="true" />
                <div>
                  <strong>20+ Years</strong>
                  <span>Academic Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING VERIFIED CAMPUS STATS BAR */}
      <section aria-label="School highlights" className="ga-stats-strip">
        <div className="container">
          <ScrollReveal>
            <div className="ga-stats-card">
              <div className="ga-stats-grid">
                {campusStats.map((stat, idx) => (
                  <div key={idx} className="ga-stat-item">
                    <strong className="ga-stat-value">{stat.value}</strong>
                    <span className="ga-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* PRINCIPAL MESSAGE */}
      <section className="principal-section">
        <div className="container principal-grid">
          <ScrollReveal direction="left">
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
          </ScrollReveal>

          <ScrollReveal direction="right" delay={120}>
            <div className="principal-content">
              <Quote size={44} className="quote-icon" aria-hidden="true" />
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
                  <p>Founder Principal, Global Academy</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="features-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="ga-section-eyebrow">Our Distinction</span>
              <h2>Why Choose Global Academy?</h2>
            </div>
          </ScrollReveal>
          <div className="feature-grid">
            {whyGlobal.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 90}>
                <div className="feature-card">
                  <div className="feature-card-top">
                    <div className="feature-icon-box">
                      <item.icon size={24} />
                    </div>
                    <span className="feature-num">{item.num}</span>
                  </div>
                  <div className="feature-card-body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMIC PROGRAMS PREVIEW */}
      <section className="ga-home-band ga-home-band-white">
        <div className="container">
          <ScrollReveal>
            <div className="ga-band-header">
              <div>
                <span className="ga-section-eyebrow">Curriculum</span>
                <h2>Academic Programs (Montessori – Grade 10)</h2>
              </div>
              <Link href="/academic-program" className="btn-secondary-custom">
                Full Curriculum <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="ga-programs-grid">
            {academicLevels.map((level, idx) => (
              <ScrollReveal key={idx} delay={idx * 80}>
                <div className="ga-program-card">
                  <span className="ga-program-badge">{level.grades}</span>
                  <h3>{level.stage}</h3>
                  <p>{level.description}</p>
                  <div className="ga-program-footer">
                    <span>{level.focus}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES GRID */}
      <section className="ga-home-band">
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="ga-section-eyebrow">School Life</span>
              <h2>Campus Facilities &amp; Support</h2>
            </div>
          </ScrollReveal>
          <div className="ga-grid-3">
            {schoolFeatures.map((item, idx) => (
              <ScrollReveal key={idx} delay={(idx % 3) * 70}>
                <div className="ga-facility-card">
                  <div className="ga-facility-icon">
                    <item.icon size={22} />
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & HALL OF FAME */}
      <section className="ga-home-band ga-home-band-subtle">
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="ga-section-eyebrow">Hall of Fame</span>
              <h2>Our Proud Achievements</h2>
              <p className="ga-section-lead">
                Recognized globally and locally for our persistent dedication to excellence in education, infrastructure, and student development.
              </p>
            </div>
          </ScrollReveal>
          <div className="ga-achievements-grid">
            <ScrollReveal delay={0}>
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
            </ScrollReveal>

            <ScrollReveal delay={90}>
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
            </ScrollReveal>

            <ScrollReveal delay={180}>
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
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* REAL CAMPUS & LEGACY SHOWCASE */}
      <section className="ga-home-band ga-home-band-white">
        <div className="container">
          <ScrollReveal>
            <div className="ga-band-header">
              <div>
                <span className="ga-section-eyebrow">Our Campus &amp; Legacy</span>
                <h2>Life at Global Academy</h2>
              </div>
              <Link href="/gallery" className="btn-secondary-custom">
                View Photo Gallery <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="ga-grid-2">
            <ScrollReveal delay={0}>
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
            </ScrollReveal>

            <ScrollReveal delay={100}>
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
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="ga-final-cta">
        <div className="ga-final-cta-glow" aria-hidden="true" />
        <div className="container ga-final-cta-inner">
          <ScrollReveal>
            <h2>Start Your Journey Today</h2>
            <p>
              Admissions are now open for the upcoming academic session. Join the Global family and give your future the best start.
            </p>
            <div className="btn-group ga-final-cta-actions">
              <Link href="/admission" className="cta-btn ga-cta-white">
                Explore Admissions <ArrowRight size={18} />
              </Link>
              <Link href="/contact-us" className="ga-cta-outline-white">
                Contact Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}

export default HomePage
