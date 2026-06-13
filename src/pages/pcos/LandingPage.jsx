import { Link } from 'react-router-dom';
import './LandingPage.css';

const stats = [
  { value: '1 in 10', label: 'Women have PCOS worldwide', icon: '🌍' },
  { value: '70%', label: 'Are undiagnosed globally', icon: '⚠️' },
  { value: '1%', label: 'Experience premature ovarian insufficiency', icon: '📊' },
  { value: '200M+', label: 'Women affected by PCOS', icon: '💜' },
];

const features = [
  {
    id: 'feature-predict',
    icon: '🔬',
    title: 'AI Prediction System',
    desc: 'Enter your symptoms or upload an ultrasound image. Our Random Forest + XGBoost + CNN ensemble gives you an instant PCOS risk assessment.',
    tag: 'ML-Powered',
    tagColor: 'rose',
    link: '/predict',
    gradient: 'linear-gradient(135deg, rgba(244,63,94,0.2), rgba(168,85,247,0.1))',
  },
  {
    id: 'feature-chatbot',
    icon: '💬',
    title: 'CysterBot — AI Chatbot',
    desc: 'Ask anything about PCOS, early menopause, hormones, fertility, diet, or treatment. Our RAG-powered chatbot gives medically-grounded answers, instantly.',
    tag: 'RAG + LLM',
    tagColor: 'purple',
    link: '/chat',
    gradient: 'linear-gradient(135deg, rgba(168,85,247,0.2), rgba(20,184,166,0.1))',
  },
  {
    id: 'feature-community',
    icon: '👭',
    title: 'Cyster Community',
    desc: 'Join thousands of women in our supportive, Discord-style community. Share experiences, ask questions, and find your tribe — you are never alone.',
    tag: 'Community',
    tagColor: 'teal',
    link: '/community',
    gradient: 'linear-gradient(135deg, rgba(20,184,166,0.2), rgba(244,63,94,0.1))',
  },
  {
    id: 'feature-learn',
    icon: '📚',
    title: 'Learn Hub',
    desc: 'Explore hundreds of evidence-based articles on PCOS symptoms, menopause management, fertility, mental health, diet tips, and much more.',
    tag: 'Education',
    tagColor: 'rose',
    link: '/learn',
    gradient: 'linear-gradient(135deg, rgba(244,63,94,0.15), rgba(20,184,166,0.15))',
  },
];

const testimonials = [
  {
    id: 'test-1',
    name: 'Priya M.',
    age: 27,
    quote: "CysterCycle's prediction tool flagged my symptoms and pushed me to get tested. I was diagnosed with PCOS at 27 — early enough to manage it properly. This platform literally changed my life.",
    avatar: '👩🏽',
    tag: 'PCOS Diagnosed',
  },
  {
    id: 'test-2',
    name: 'Anjali R.',
    age: 34,
    quote: "I asked CysterBot about my missed periods and hot flashes at 34. It explained premature ovarian insufficiency so clearly. I got tested, started HRT, and feel like myself again.",
    avatar: '👩🏽‍🦱',
    tag: 'POI Survivor',
  },
  {
    id: 'test-3',
    name: 'Sarah K.',
    age: 31,
    quote: "The community section is everything. I found women who actually understand what I'm going through — the hair loss, the weight struggles, the emotional rollercoaster. You are not alone here.",
    avatar: '👩🏻',
    tag: 'Community Member',
  },
];

const articles = [
  { id: 'art-1', title: '10 Signs You Might Have PCOS', category: 'PCOS Basics', time: '5 min read', emoji: '🔍' },
  { id: 'art-2', title: 'Early Menopause at 35: My Story', category: 'Personal Stories', time: '8 min read', emoji: '💜' },
  { id: 'art-3', title: 'The PCOS-Friendly Diet Guide', category: 'Nutrition', time: '12 min read', emoji: '🥗' },
  { id: 'art-4', title: 'HRT: Everything You Need to Know', category: 'Treatment', time: '10 min read', emoji: '💊' },
];

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* Floating orbs background */}
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* ===== HERO ===== */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-badge">
            <span>🌸</span>
            <span>Women's Health Intelligence Platform</span>
          </div>

          <h1 className="hero-title">
            Know Your Cycle,{' '}
            <span className="gradient-text">Know Your Power</span>
          </h1>

          <p className="hero-subtitle">
            CysterCycle is the AI-powered health platform built for women with PCOS and early menopause.
            Predict, learn, heal, and connect — all in one place.
          </p>

          <div className="hero-cta-group">
            <Link to="/predict" className="btn-primary hero-cta-primary" id="hero-cta-predict">
              🔬 Check My PCOS Risk
            </Link>
            <Link to="/chat" className="btn-secondary hero-cta-secondary" id="hero-cta-chat">
              💬 Talk to CysterBot
            </Link>
          </div>

          {/* Floating cards */}
          <div className="hero-floating-cards">
            <div className="floating-card fc-1 animate-float">
              <span className="fc-icon">✅</span>
              <div>
                <div className="fc-label">PCOS Prediction</div>
                <div className="fc-value">87% Accuracy</div>
              </div>
            </div>
            <div className="floating-card fc-2 animate-float" style={{animationDelay: '1s'}}>
              <span className="fc-icon">💜</span>
              <div>
                <div className="fc-label">Community</div>
                <div className="fc-value">12,400+ Cysters</div>
              </div>
            </div>
            <div className="floating-card fc-3 animate-float" style={{animationDelay: '2s'}}>
              <span className="fc-icon">💬</span>
              <div>
                <div className="fc-label">CysterBot Queries</div>
                <div className="fc-value">Live 24/7</div>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="hero-visual">
            <div className="hero-circle">
              <div className="hc-ring hc-ring-1"></div>
              <div className="hc-ring hc-ring-2"></div>
              <div className="hc-ring hc-ring-3"></div>
              <div className="hc-center">
                <span className="hc-emoji">🌸</span>
                <span className="hc-text">CysterCycle</span>
              </div>
              {/* Orbiting dots */}
              {[0,1,2,3,4,5,6,7].map(i => (
                <div key={i} className="orbit-dot" style={{
                  transform: `rotate(${i * 45}deg) translateX(140px)`,
                  animationDelay: `${i * 0.4}s`
                }}></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i} className="stat-card glass-card" id={`stat-${i}`}>
                <span className="stat-icon">{stat.icon}</span>
                <div className="stat-value gradient-text">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="features-section">
        <div className="container">
          <div className="text-center">
            <div className="badge badge-rose" style={{marginBottom: '16px'}}>✨ Everything You Need</div>
            <h2 className="section-title">Your Complete PCOS Companion</h2>
            <p className="section-subtitle">
              From early detection to daily support — CysterCycle has every tool you need to take charge of your hormonal health.
            </p>
          </div>

          <div className="features-grid">
            {features.map(f => (
              <Link key={f.id} to={f.link} id={f.id} className="feature-card glass-card" style={{background: f.gradient}}>
                <div className="feature-icon-wrap">
                  <span className="feature-icon">{f.icon}</span>
                </div>
                <div className={`badge badge-${f.tagColor}`} style={{marginBottom: '12px'}}>{f.tag}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-link">
                  Explore →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="how-section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">How CysterCycle Works</h2>
            <p className="section-subtitle">Three simple steps to take control of your health</p>
          </div>
          <div className="steps-grid">
            {[
              { num: '01', icon: '📋', title: 'Answer Questions or Upload Image', desc: 'Fill in your symptoms questionnaire or upload an ultrasound scan for AI analysis' },
              { num: '02', icon: '🤖', title: 'AI Analyzes Your Profile', desc: 'Our Random Forest + XGBoost + CNN model processes your data using clinical decision science' },
              { num: '03', icon: '📊', title: 'Get Your Personalized Report', desc: 'Receive a detailed risk assessment, contributing factors, and personalized recommendations' },
            ].map((step, i) => (
              <div key={i} className="step-card glass-card" id={`step-${i + 1}`}>
                <div className="step-num">{step.num}</div>
                <span className="step-icon">{step.icon}</span>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
                {i < 2 && <div className="step-connector">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="testimonials-section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Real Stories from Real Cysters</h2>
            <p className="section-subtitle">Women who found answers, support, and community through CysterCycle</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(t => (
              <div key={t.id} id={t.id} className="testimonial-card glass-card">
                <div className="testimonial-quote">❝</div>
                <p className="testimonial-text">{t.quote}</p>
                <div className="testimonial-footer">
                  <span className="testimonial-avatar">{t.avatar}</span>
                  <div>
                    <div className="testimonial-name">{t.name}, {t.age}</div>
                    <div className="badge badge-rose" style={{fontSize: '0.7rem', padding: '2px 8px'}}>{t.tag}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LATEST ARTICLES ===== */}
      <section className="articles-preview-section">
        <div className="container">
          <div className="articles-header">
            <div>
              <h2 className="section-title" style={{marginBottom: '8px'}}>From the Learn Hub</h2>
              <p style={{color: 'var(--text-secondary)'}}>Evidence-based articles written for women, by women</p>
            </div>
            <Link to="/learn" className="btn-secondary">View All Articles →</Link>
          </div>
          <div className="articles-preview-grid">
            {articles.map(a => (
              <Link key={a.id} id={a.id} to="/learn" className="article-preview-card glass-card">
                <span className="article-emoji">{a.emoji}</span>
                <div className="badge badge-purple" style={{fontSize: '0.7rem', padding: '2px 8px', marginBottom: '10px'}}>{a.category}</div>
                <h4 className="article-preview-title">{a.title}</h4>
                <div className="article-time">⏱ {a.time}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-banner-inner glass-card">
            <div className="cta-orb cta-orb-1"></div>
            <div className="cta-orb cta-orb-2"></div>
            <h2 className="cta-banner-title">You Deserve Answers. <span className="gradient-text">Start Today.</span></h2>
            <p className="cta-banner-subtitle">
              Join 12,400+ women who are taking charge of their PCOS and menopause journey with CysterCycle.
            </p>
            <div className="cta-banner-btns">
              <Link to="/predict" className="btn-primary" id="cta-banner-predict">🔬 Check My PCOS Risk — Free</Link>
              <Link to="/community" className="btn-secondary" id="cta-banner-community">👭 Join the Community</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <span className="logo-text" style={{fontFamily: "'Playfair Display', serif", fontSize: '1.4rem'}}>
                Cyster<span className="logo-accent">Cycle</span>
              </span>
              <p className="footer-tagline">Empowering women with PCOS & early menopause through AI, community, and knowledge.</p>
              <div className="footer-social">
                {['🐦', '📸', '💼', '📌'].map((icon, i) => (
                  <button key={i} className="social-btn">{icon}</button>
                ))}
              </div>
            </div>
            <div className="footer-links">
              {[
                { heading: 'Platform', links: ['Prediction Tool', 'CysterBot', 'Community', 'Learn Hub'] },
                { heading: 'Health Topics', links: ['PCOS', 'Early Menopause', 'Fertility', 'Hormones', 'Mental Health'] },
                { heading: 'Support', links: ['FAQ', 'Contact Us', 'Medical Disclaimer', 'Privacy Policy'] },
              ].map((col, i) => (
                <div key={i} className="footer-col">
                  <h4 className="footer-col-title">{col.heading}</h4>
                  {col.links.map(link => (
                    <a key={link} href="#" className="footer-link">{link}</a>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 CysterCycle. For educational purposes only. Not a substitute for professional medical advice.</p>
            <p className="footer-heart">Made with 💜 for every woman on this journey</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
