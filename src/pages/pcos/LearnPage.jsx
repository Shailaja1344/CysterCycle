import { useState } from 'react';
import './LearnPage.css';

const CATEGORIES = ['All', 'PCOS Basics', 'Early Menopause', 'Nutrition', 'Mental Health', 'Fertility', 'Treatment', 'Personal Stories'];

const ARTICLES = [
  {
    id: 'a1', title: '10 Early Signs of PCOS You Might Be Ignoring',
    category: 'PCOS Basics', time: '6 min read', emoji: '🔍', featured: true,
    excerpt: 'Many women live with PCOS symptoms for years without knowing it. From irregular periods to sudden weight gain, learn the 10 telltale signs that your hormones may need attention.',
    author: 'Dr. Priya Menon', authorRole: 'Gynecologist',
    tags: ['pcos', 'symptoms', 'diagnosis'],
  },
  {
    id: 'a2', title: 'Understanding Premature Ovarian Insufficiency (POI)',
    category: 'Early Menopause', time: '8 min read', emoji: '🌡️', featured: true,
    excerpt: 'POI affects 1% of women under 40. This comprehensive guide covers what POI is, how it\'s diagnosed, what treatments are available, and how to protect your long-term health.',
    author: 'Dr. Ananya Sharma', authorRole: 'Endocrinologist',
    tags: ['menopause', 'poi', 'treatment'],
  },
  {
    id: 'a3', title: 'The Anti-Inflammatory PCOS Diet: A Complete Guide',
    category: 'Nutrition', time: '12 min read', emoji: '🥗', featured: false,
    excerpt: 'Discover exactly what to eat, what to avoid, and why the low-GI, anti-inflammatory diet is the most evidence-backed nutritional approach for managing PCOS symptoms.',
    author: 'Nisha Patel', authorRole: 'Clinical Nutritionist',
    tags: ['diet', 'nutrition', 'inflammation'],
  },
  {
    id: 'a4', title: 'PCOS and Anxiety: Breaking the Hormonal Loop',
    category: 'Mental Health', time: '7 min read', emoji: '💜', featured: false,
    excerpt: 'Women with PCOS are 3x more likely to have anxiety. Explore the hormonal mechanisms behind PCOS-related mood disorders and practical CBT-based strategies to reclaim your wellbeing.',
    author: 'Dr. Sunita Rao', authorRole: 'Psychiatrist',
    tags: ['anxiety', 'mental health', 'hormones'],
  },
  {
    id: 'a5', title: 'Getting Pregnant with PCOS: Your Complete Fertility Roadmap',
    category: 'Fertility', time: '15 min read', emoji: '🤰', featured: false,
    excerpt: 'From letrozole to IVF, this guide walks you through every fertility treatment option for women with PCOS — with success rates, timelines, and what to discuss with your doctor.',
    author: 'Dr. Lakshmi Pillai', authorRole: 'Reproductive Endocrinologist',
    tags: ['fertility', 'pregnancy', 'ivf'],
  },
  {
    id: 'a6', title: 'Metformin for PCOS: What You Need to Know in 2026',
    category: 'Treatment', time: '9 min read', emoji: '💊', featured: false,
    excerpt: 'Metformin remains one of the most prescribed medications for PCOS. Get the full picture: how it works, who benefits most, side effects, and how it compares to inositol.',
    author: 'Dr. Rekha Nair', authorRole: 'Endocrinologist',
    tags: ['metformin', 'treatment', 'insulin'],
  },
  {
    id: 'a7', title: 'My PCOS Journey: From Denial to Diagnosis to Thriving',
    category: 'Personal Stories', time: '10 min read', emoji: '🌸', featured: false,
    excerpt: 'Priya Sharma shares her 5-year journey from unexplained symptoms to PCOS diagnosis and how she reclaimed her health through lifestyle changes, community support, and self-compassion.',
    author: 'Priya Sharma', authorRole: 'Community Member',
    tags: ['story', 'journey', 'pcos'],
  },
  {
    id: 'a8', title: 'HRT for Early Menopause: Separating Fact from Fear',
    category: 'Treatment', time: '11 min read', emoji: '🔬', featured: false,
    excerpt: 'The old HRT fears don\'t apply to young women with POI. This evidence-based guide explains why HRT is not just safe but strongly recommended for women with premature menopause.',
    author: 'Dr. Meera Kumar', authorRole: 'Menopause Specialist',
    tags: ['hrt', 'menopause', 'treatment'],
  },
  {
    id: 'a9', title: 'Strength Training for PCOS: Why Your Muscles Are Your Medicine',
    category: 'Nutrition', time: '8 min read', emoji: '🏋️‍♀️', featured: false,
    excerpt: 'Research shows strength training is the single most effective exercise for PCOS-related insulin resistance. Here\'s a beginner guide to getting started — no gym required.',
    author: 'Kritika Verma', authorRole: 'Certified Fitness Coach',
    tags: ['exercise', 'fitness', 'insulin'],
  },
  {
    id: 'a10', title: 'Inositol for PCOS: The Natural Alternative to Metformin?',
    category: 'Treatment', time: '10 min read', emoji: '🌿', featured: false,
    excerpt: 'Myo-inositol and D-chiro-inositol are gaining attention as natural PCOS supplements. We break down the science, the best ratio, dosage, and what results you can realistically expect.',
    author: 'Dr. Divya Menon', authorRole: 'Integrative Medicine',
    tags: ['inositol', 'supplements', 'natural'],
  },
  {
    id: 'a11', title: 'Navigating Perimenopause in Your 30s and 40s',
    category: 'Early Menopause', time: '9 min read', emoji: '🌺', featured: false,
    excerpt: 'Perimenopause can begin up to 10 years before menopause. Recognize the signs, understand the hormonal shifts, and learn how to manage symptoms during this transition.',
    author: 'Dr. Tara Singh', authorRole: 'OB/GYN',
    tags: ['perimenopause', 'hormones', 'transition'],
  },
  {
    id: 'a12', title: 'PCOS and Skin: From Acne to Acanthosis Nigricans',
    category: 'PCOS Basics', time: '7 min read', emoji: '✨', featured: false,
    excerpt: 'Your skin reflects your hormones. Discover how PCOS causes acne, dark patches, and skin tags — and the dermatologist-approved treatments that actually work.',
    author: 'Dr. Riya Joshi', authorRole: 'Dermatologist',
    tags: ['skin', 'acne', 'pcos'],
  },
];

const FAQ_ITEMS = [
  { q: 'Is PCOS curable?', a: 'PCOS has no cure, but it\'s very manageable. With the right combination of lifestyle changes, medication, and support, most women with PCOS can live healthy, fulfilling lives and manage their symptoms effectively.' },
  { q: 'Can PCOS go away on its own?', a: 'PCOS is a lifelong condition, but symptoms can significantly improve — particularly with weight loss, exercise, and proper hormonal management. Some women find symptoms ease after menopause.' },
  { q: 'At what age does PCOS typically start?', a: 'PCOS symptoms often begin around puberty (12-16 years) when menstrual cycles start. However, many women aren\'t diagnosed until their 20s or 30s when they seek help for irregular periods or fertility concerns.' },
  { q: 'Is early menopause the same as PCOS?', a: 'No — they are different conditions. PCOS involves excess androgens and usually many follicles. POI/early menopause involves ovaries stopping function early. However, they can coexist, and both affect hormonal health.' },
  { q: 'Can I have PCOS without cysts?', a: 'Yes! Despite the name, you don\'t need ovarian cysts to have PCOS. The Rotterdam criteria only requires 2 of 3: irregular ovulation, elevated androgens, or polycystic ovarian appearance on ultrasound.' },
  { q: 'Does PCOS affect my lifespan?', a: 'PCOS itself doesn\'t shorten lifespan, but its associated risks (type 2 diabetes, cardiovascular disease, endometrial cancer) can. Proper management significantly reduces these risks.' },
];

export default function LearnPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  const filtered = ARTICLES.filter(a => {
    const matchCat = activeCategory === 'All' || a.category === activeCategory;
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      a.tags.some(t => t.includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const featured = ARTICLES.filter(a => a.featured);

  return (
    <div className="learn-page">
      <div className="bg-orbs">
        <div className="orb orb-3" style={{ opacity: 0.08 }}></div>
      </div>

      <div className="container" style={{ paddingTop: '100px', paddingBottom: '80px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div className="text-center" style={{ marginBottom: '48px' }}>
          <div className="badge badge-purple" style={{ marginBottom: '16px' }}>📚 Evidence-Based Articles</div>
          <h1 className="section-title">The CysterCycle Learn Hub</h1>
          <p className="section-subtitle">
            Comprehensive, medically-reviewed articles on PCOS, early menopause, nutrition, mental health, fertility, and more — written for women, by experts.
          </p>

          {/* Search */}
          <div className="learn-search">
            <span className="search-icon">🔍</span>
            <input
              id="learn-search"
              type="text"
              className="form-input"
              placeholder="Search articles (e.g. 'inositol', 'hot flashes', 'fertility')..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: '44px' }}
            />
          </div>
        </div>

        {/* Featured articles */}
        {!search && activeCategory === 'All' && (
          <div className="featured-section">
            <h2 className="learn-section-heading">⭐ Featured Articles</h2>
            <div className="featured-grid">
              {featured.map(a => (
                <div
                  key={a.id}
                  id={`featured-${a.id}`}
                  className="featured-card glass-card"
                  onClick={() => setSelectedArticle(a)}
                >
                  <div className="featured-emoji">{a.emoji}</div>
                  <div className={`badge badge-rose`} style={{ marginBottom: '12px', alignSelf: 'flex-start' }}>
                    {a.category}
                  </div>
                  <h3 className="featured-title">{a.title}</h3>
                  <p className="featured-excerpt">{a.excerpt}</p>
                  <div className="featured-footer">
                    <div className="author-info">
                      <div className="author-name">{a.author}</div>
                      <div className="author-role">{a.authorRole}</div>
                    </div>
                    <span className="article-time">⏱ {a.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category filters */}
        <div className="category-filters">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              id={`cat-${cat}`}
              className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles grid */}
        <div className="articles-grid">
          {filtered.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
              No articles found. Try a different search or category.
            </div>
          )}
          {filtered.map(a => (
            <div
              key={a.id}
              id={`article-${a.id}`}
              className="article-card glass-card"
              onClick={() => setSelectedArticle(a)}
            >
              <div className="article-card-top">
                <span className="article-card-emoji">{a.emoji}</span>
                <div className={`badge badge-purple`}>{a.category}</div>
              </div>
              <h3 className="article-card-title">{a.title}</h3>
              <p className="article-card-excerpt">{a.excerpt}</p>
              <div className="article-card-footer">
                <div>
                  <div className="author-name">{a.author}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{a.authorRole}</div>
                </div>
                <span className="article-time">⏱ {a.time}</span>
              </div>
              <div className="article-tags">
                {a.tags.map(t => (
                  <span key={t} className="article-tag">#{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="faq-section">
          <div className="text-center" style={{ marginBottom: '32px' }}>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>Quick answers to the most common PCOS & menopause questions</p>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} id={`faq-${i}`} className={`faq-item glass-card ${openFaq === i ? 'open' : ''}`}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{item.q}</span>
                  <span className="faq-chevron">{openFaq === i ? '▲' : '▼'}</span>
                </button>
                {openFaq === i && (
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Article Reader Modal */}
        {selectedArticle && (
          <div className="modal-overlay" onClick={() => setSelectedArticle(null)}>
            <div className="article-reader glass-card" onClick={e => e.stopPropagation()}>
              <div className="reader-header">
                <div>
                  <div className={`badge badge-rose`} style={{ marginBottom: '8px' }}>{selectedArticle.category}</div>
                  <h2 className="reader-title">{selectedArticle.title}</h2>
                  <div className="reader-meta">
                    <span>👩‍⚕️ {selectedArticle.author} — {selectedArticle.authorRole}</span>
                    <span>⏱ {selectedArticle.time}</span>
                  </div>
                </div>
                <button className="modal-close" onClick={() => setSelectedArticle(null)}>✕</button>
              </div>
              <div className="reader-body">
                <p className="reader-intro">{selectedArticle.excerpt}</p>
                <div className="reader-content">
                  <p>This is a preview of the article. Full articles are available in our premium Learn Hub. Our editorial team of gynecologists, endocrinologists, and women's health specialists has reviewed all content for medical accuracy.</p>
                  <br/>
                  <p>Key topics covered in <strong>{selectedArticle.title}</strong>:</p>
                  <ul>
                    {selectedArticle.tags.map((t, i) => (
                      <li key={i}>📌 {t.charAt(0).toUpperCase() + t.slice(1)}</li>
                    ))}
                  </ul>
                  <br/>
                  <p className="reader-disclaimer">💊 <em>Always consult a qualified healthcare professional before starting any treatment. This article is for educational purposes only.</em></p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
