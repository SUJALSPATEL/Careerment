import { useNavigate } from 'react-router-dom'
import { useApplicationContext } from '../context/ApplicationContext'
import styles from './Home.module.css'

const FEATURES = [
  {
    icon: '⚡',
    title: 'Auto Status Updates',
    desc: 'Application status tracks automatically — from "In Review" to offer letter, no manual input needed.',
    color: '#f59e0b',
  },
  {
    icon: '📊',
    title: 'Real-time Analytics',
    desc: 'Visualize response rates, interview counts, and offers across a rich dashboard.',
    color: '#6366f1',
  },
  {
    icon: '🔍',
    title: 'Smart Job Search',
    desc: 'Search and filter 58+ opportunities. Find roles that match your skills and location.',
    color: '#10b981',
  },
  {
    icon: '🛡️',
    title: 'Privacy First',
    desc: 'All your data lives in your browser. No accounts, no tracking, just you.',
    color: '#8b5cf6',
  },
  {
    icon: '📝',
    title: 'One-click Apply',
    desc: 'Submit your name, phone, and resume in seconds. Careerment does the rest.',
    color: '#ef4444',
  },
  {
    icon: '🎯',
    title: 'Zero Spreadsheets',
    desc: 'Stop juggling tabs. Track every application in one clean, organized place.',
    color: '#06b6d4',
  },
]

const FAQS = [
  {
    q: 'What is Careerment?',
    a: 'Careerment is your smart job application tracker — browse jobs, apply in seconds, and watch your status update automatically.',
  },
  {
    q: 'How does status tracking work?',
    a: 'After applying, your status moves automatically from "In Review" → "Interview Scheduled" → offer or rejection.',
  },
  {
    q: 'Is this free to use?',
    a: 'Yes, completely free. All data is stored locally in your browser — no account needed.',
  },
  {
    q: 'Can I see jobs I already applied to?',
    a: 'Yes! Switch to the "Applied Jobs" tab on the Jobs page to see all your applications with full details.',
  },
  {
    q: 'Can I filter or search jobs?',
    a: 'Absolutely — search by company, role, or location instantly in the Jobs tab.',
  },
  {
    q: 'How is my resume handled?',
    a: 'Upload your resume once per application. Everything is stored securely in your browser.',
  },
]

const Home = () => {
  const navigate = useNavigate()
  const { applications } = useApplicationContext()

  return (
    <div className={styles.home}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>🚀 Smart Job Tracker</div>
          <h1 className={styles.title}>
            Land Your Dream Job
            <span className={styles.titleAccent}> Faster.</span>
          </h1>
          <p className={styles.description}>
            Stop managing spreadsheets. Careerment tracks every application, auto-updates statuses, and gives you real-time analytics — all in one beautiful dashboard.
          </p>
          <div className={styles.heroActions}>
            <button className={styles.ctaBtn} onClick={() => navigate('/jobs')}>
              Browse Jobs →
            </button>
            {applications.length > 0 && (
              <button className={styles.ctaBtnSecondary} onClick={() => navigate('/analytics')}>
                📊 View Analytics
              </button>
            )}
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>58+</span>
              <span className={styles.heroStatLabel}>Jobs Available</span>
            </div>
            <div className={styles.heroStatDivider} />
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>{applications.length}</span>
              <span className={styles.heroStatLabel}>Your Applications</span>
            </div>
            <div className={styles.heroStatDivider} />
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>100%</span>
              <span className={styles.heroStatLabel}>Free & Private</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className={styles.features}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionLabel}>Why Careerment</div>
          <h2 className={styles.sectionTitle}>Everything you need to track your job search</h2>
          <div className={styles.featuresGrid}>
            {FEATURES.map((f, i) => (
              <div key={i} className={styles.featureCard} style={{ '--card-color': f.color }}>
                <div className={styles.featureIconWrap} style={{ backgroundColor: f.color + '22' }}>
                  <span className={styles.featureIcon}>{f.icon}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className={styles.howItWorks}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionLabel}>How It Works</div>
          <h2 className={styles.sectionTitle}>Three steps to your next offer</h2>
          <div className={styles.stepsGrid}>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>01</div>
              <h3>Browse Jobs</h3>
              <p>Search 58+ curated job openings from top tech companies. Filter by role, location, or salary.</p>
            </div>
            <div className={styles.stepArrow}>→</div>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>02</div>
              <h3>Apply in Seconds</h3>
              <p>Submit your name, phone number, and resume. Careerment logs everything automatically.</p>
            </div>
            <div className={styles.stepArrow}>→</div>
            <div className={styles.stepCard}>
              <div className={styles.stepNumber}>03</div>
              <h3>Track & Analyze</h3>
              <p>Watch your applications move through statuses and gain insights from your analytics dashboard.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className={styles.faqs}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionLabel}>FAQ</div>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <div className={styles.faqsGrid}>
            {FAQS.map((faq, idx) => (
              <div key={idx} className={styles.faqItem}>
                <h4>{faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Support ── */}
      <section className={styles.support}>
        <div className={styles.sectionContainer}>
          <div className={styles.supportContent}>
            <h2>Need Help?</h2>
            <p>Have questions or feedback? We'd love to hear from you!</p>
            <a href="mailto:4434Sujal@gmail.com" className={styles.supportEmail}>
              📧 4434Sujal@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* ── CTA Footer ── */}
      <section className={styles.ctaFooter}>
        <div className={styles.ctaFooterInner}>
          <h3>Ready to take control of your job search?</h3>
          <p>Join thousands of candidates who track smarter with Careerment.</p>
          <button className={styles.ctaBtnLarge} onClick={() => navigate('/jobs')}>
            Start Exploring Jobs →
          </button>
        </div>
      </section>
    </div>
  )
}

export default Home
