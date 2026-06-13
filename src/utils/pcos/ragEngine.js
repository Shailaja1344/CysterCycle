// CysterCycle — RAG (Retrieval-Augmented Generation) Chatbot Engine
// Uses a curated medical knowledge base with TF-IDF style retrieval

// ==============================
// KNOWLEDGE BASE
// ==============================
const knowledgeBase = [
  // PCOS - What is it
  {
    id: 'pcos-def',
    tags: ['pcos', 'what is', 'definition', 'overview', 'polycystic'],
    question: 'What is PCOS?',
    answer: `**Polycystic Ovary Syndrome (PCOS)** is one of the most common hormonal disorders affecting women of reproductive age, affecting 1 in 10 women worldwide. 🌸

**Key characteristics:**
• **Hormonal imbalance** — elevated androgens (male hormones) like testosterone
• **Irregular or absent periods** — due to irregular ovulation
• **Polycystic ovaries** — ovaries may contain many small fluid-filled sacs (follicles)

**Important:** You don't need all three to have PCOS. A diagnosis requires at least 2 of the 3 Rotterdam criteria.

*Source: Rotterdam ESHRE/ASRM Consensus, 2003; WHO Guidelines*`,
  },
  {
    id: 'pcos-symptoms',
    tags: ['symptoms', 'signs', 'pcos', 'what are', 'how do i know'],
    question: 'What are the symptoms of PCOS?',
    answer: `**Common PCOS Symptoms:** 🩺

**Menstrual irregularities:**
• Infrequent periods (oligomenorrhea) — fewer than 8 per year
• Absent periods (amenorrhea)
• Heavy, prolonged bleeding

**Hormonal symptoms (androgenic):**
• Excess facial/body hair (hirsutism) — 70% of women with PCOS
• Persistent acne, especially on chin/jaw
• Hair thinning or male-pattern baldness

**Metabolic symptoms:**
• Unexplained weight gain, especially around the belly
• Skin darkening in folds (acanthosis nigricans)
• Insulin resistance / difficulty losing weight

**Other:** Fatigue, mood swings, anxiety, depression, sleep apnea, fertility difficulties

*Source: Endocrine Society Clinical Practice Guidelines, 2023*`,
  },
  {
    id: 'pcos-causes',
    tags: ['cause', 'why', 'reason', 'pcos', 'genetics', 'insulin'],
    question: 'What causes PCOS?',
    answer: `**Causes of PCOS** are multifactorial — no single cause is known. 🔬

**Key contributing factors:**

1. **Insulin resistance** — The #1 driver in most women. High insulin → ovaries produce excess testosterone
2. **Genetics** — PCOS runs in families. If your mother or sister has it, you're 50% more likely to develop it
3. **Hormonal dysregulation** — Abnormal LH/FSH ratio disrupts normal ovulation
4. **Inflammation** — Low-grade chronic inflammation stimulates androgen production
5. **Environmental factors** — Endocrine-disrupting chemicals (BPA, plastics) may play a role

**The cascade:** Insulin resistance → high insulin → high LH → high androgens → follicles don't mature → irregular ovulation → irregular periods

*Source: Nature Reviews Endocrinology, 2022; Journal of Clinical Endocrinology*`,
  },
  {
    id: 'pcos-diagnosis',
    tags: ['diagnose', 'diagnosis', 'how', 'test', 'doctor', 'check', 'confirm'],
    question: 'How is PCOS diagnosed?',
    answer: `**PCOS Diagnosis Process** 🏥

Diagnosis follows the **Rotterdam Criteria** (2003) — you need ≥ 2 of 3:

**1. Clinical/biochemical hyperandrogenism:**
• Blood test: elevated testosterone, DHEAS, or androstenedione
• Physical signs: excess hair, acne, hair loss

**2. Oligo/anovulation:**
• Fewer than 8 periods per year
• Cycles longer than 35 days

**3. Polycystic ovarian morphology on ultrasound:**
• ≥12 follicles (2–9mm) per ovary, OR
• Ovarian volume >10 mL

**Tests your doctor will order:**
• Pelvic ultrasound
• Hormonal panel: FSH, LH, testosterone, DHEAS, prolactin, thyroid (TSH)
• Fasting insulin and glucose (HOMA-IR)
• AMH (Anti-Müllerian Hormone) — excellent PCOS marker

**Other conditions to rule out:** Thyroid disorders, Cushing's syndrome, congenital adrenal hyperplasia

*Source: ESHRE/ASRM Rotterdam Consensus; ACOG Practice Bulletin 2018*`,
  },
  {
    id: 'pcos-treatment',
    tags: ['treatment', 'cure', 'medicine', 'manage', 'therapy', 'how to treat'],
    question: 'What are the treatments for PCOS?',
    answer: `**PCOS Treatment Options** 💊

There is no single cure, but PCOS is very manageable. Treatment depends on your goals:

**For all women with PCOS:**
• **Lifestyle modification** — The most effective first-line treatment. Even 5-10% weight loss can restore periods and improve insulin sensitivity
• **Low-glycemic index diet** — Reduces insulin spikes
• **Regular exercise** — 150 min/week moderate-intensity

**For menstrual regulation:**
• Combined oral contraceptive pills (OCP) — regulates cycles, reduces androgens
• Progesterone-only therapy (if OCP not suitable)

**For insulin resistance:**
• **Metformin** — improves insulin sensitivity, can restore ovulation
• Inositol (myo-inositol + D-chiro-inositol) — natural supplement with evidence

**For hirsutism/acne:**
• Anti-androgen medications (spironolactone, cyproterone)
• Topical treatments

**For fertility:**
• Letrozole (first-line ovulation induction)
• Clomiphene citrate
• IVF if needed

*Source: Endocrine Society Guidelines 2023; NICE PCOS Guidelines UK*`,
  },
  {
    id: 'pcos-diet',
    tags: ['diet', 'food', 'eat', 'nutrition', 'what to eat', 'avoid', 'meal'],
    question: 'What diet is best for PCOS?',
    answer: `**Best Diet for PCOS** 🥗

**The evidence-backed PCOS diet:**

✅ **Eat more of:**
• Low-GI carbs: lentils, chickpeas, quinoa, sweet potato, oats
• Lean protein: fish, chicken, eggs, tofu, legumes
• Healthy fats: avocado, olive oil, nuts, seeds
• Fiber-rich veggies: broccoli, spinach, kale, berries
• Anti-inflammatory spices: turmeric, cinnamon (reduces insulin resistance!)

❌ **Limit or avoid:**
• Refined carbs & sugar (white bread, pasta, sweets, soda)
• Processed foods and fast food
• Dairy (for some women — linked to IGF-1 elevation)
• Alcohol

**Supplement evidence:**
• **Inositol (4:1 ratio)** — reduces insulin resistance, restores ovulation
• **Vitamin D** — deficiency common in PCOS
• **Omega-3** — reduces inflammation, lowers triglycerides
• **Magnesium** — improves insulin sensitivity
• **NAC (N-Acetyl Cysteine)** — antioxidant, improves fertility markers

*Source: Nutrition Reviews 2022; Journal of the Academy of Nutrition & Dietetics*`,
  },
  {
    id: 'pcos-fertility',
    tags: ['fertility', 'pregnant', 'pregnancy', 'baby', 'conceive', 'infertility', 'ovulation'],
    question: 'Can I get pregnant with PCOS?',
    answer: `**Pregnancy & PCOS** 🤰

**Yes! Most women with PCOS can and do get pregnant.** PCOS is the leading cause of anovulatory infertility, but it's very treatable.

**Your options:**

1. **Lifestyle first** — Weight loss of just 5-10% can spontaneously restore ovulation in 50-60% of women
2. **Letrozole (aromatase inhibitor)** — First-line ovulation induction. ~40% pregnancy rate per cycle
3. **Clomiphene (Clomid)** — Second option, slightly lower success rate
4. **Metformin + Letrozole** — Combined therapy for insulin-resistant PCOS
5. **Gonadotropin injections** — Monitored ovarian stimulation
6. **IVF** — Highly effective; PCOS women often respond well (sometimes TOO well — watch for OHSS)

**PCOS pregnancy considerations:**
• Higher risk of gestational diabetes
• Monitor blood sugar during pregnancy
• Higher risk of miscarriage (especially if insulin-resistant)
• Generally good outcomes with proper management

**Timeline:** Many women with PCOS conceive within 6–12 months of treatment. Don't lose hope! 💜

*Source: ASRM Practice Committee, 2020; Human Reproduction Update*`,
  },
  {
    id: 'pcos-mental-health',
    tags: ['anxiety', 'depression', 'mental health', 'emotion', 'mood', 'stress', 'mental'],
    question: 'Does PCOS affect mental health?',
    answer: `**PCOS & Mental Health** 💜

PCOS significantly impacts mental wellbeing — this is often the most underdiagnosed aspect.

**Research shows:**
• Women with PCOS are **3x more likely** to have anxiety
• **2.8x higher** rates of depression compared to general population
• Higher rates of body dysmorphia, low self-esteem, and eating disorders

**Why does PCOS affect mood?**
• Hormonal fluctuations (high androgens, low progesterone)
• Insulin resistance affects brain chemistry
• Visible symptoms (hair, weight, acne) impact self-image
• Fertility concerns cause significant stress

**What helps:**
✅ **Therapy**: CBT (Cognitive Behavioral Therapy) shown most effective
✅ **Mindfulness & yoga** — reduce cortisol and androgen levels
✅ **Community** — connecting with other PCOS women
✅ **Inositol** — may improve mood via serotonin pathways
✅ **Regular exercise** — natural antidepressant
✅ **Medical treatment** of PCOS itself often improves mood

**Important:** You're not alone. An estimated 70 million women worldwide live with PCOS.

*Source: Journal of Psychiatric Research 2021; Psychoneuroendocrinology*`,
  },
  {
    id: 'pcos-hair',
    tags: ['hair loss', 'hair growth', 'hirsutism', 'unwanted hair', 'facial hair', 'hair thinning', 'bald'],
    question: 'How to deal with hair loss and unwanted hair in PCOS?',
    answer: `**PCOS Hair Issues — Causes & Solutions** 💇‍♀️

**Two opposite problems, same cause (high androgens):**

**Hirsutism (unwanted hair):**
*Areas affected: upper lip, chin, sideburns, chest, abdomen, inner thighs*

Treatment:
• **Spironolactone** (100-200mg/day) — reduces androgen action on hair follicles
• **Combined OCP** — lowers free testosterone
• Laser hair removal — permanent reduction after 6-8 sessions
• Eflornithine cream (Vaniqa) — slows facial hair growth

**Hair loss (androgenic alopecia):**
*Pattern: diffuse thinning at crown/temples*

Treatment:
• **Minoxidil 2-5%** topical — FDA-approved for female hair loss
• **Spironolactone** — reduces androgenic effect on follicles
• **PRP (Platelet-Rich Plasma)** — emerging therapy
• **Low-level laser therapy**
• Nutritional: iron, biotin, zinc, vitamin D optimization

**Timeline:** Hair changes take 6-12 months to respond. Be patient!

**Important:** These are medical conditions. You deserve treatment, not just cosmetic management.

*Source: JAAD 2022; British Journal of Dermatology*`,
  },
  {
    id: 'pcos-weight',
    tags: ['weight loss', 'weight gain', 'obesity', 'fat', 'belly', 'metabolism'],
    question: 'Why is it hard to lose weight with PCOS and what can I do?',
    answer: `**PCOS Weight Challenges** ⚖️

**Why weight loss is harder with PCOS:**
• **Insulin resistance** — cells don't respond to insulin properly → body stores more fat
• **Metabolic rate** — some studies show ~40 fewer calories burned per day
• **Hormonal hunger signals** — leptin resistance increases appetite
• **Muscle mass** — androgens can paradoxically reduce lean muscle in PCOS

**Effective strategies:**

🥗 **Diet:**
• Low-glycemic index foods (keep blood sugar stable)
• High protein (30-35% of calories) — reduces hunger hormones
• Time-restricted eating / intermittent fasting — some evidence for PCOS
• Limit ultra-processed foods

🏃 **Exercise (most important!):**
• **Strength training** — best for insulin resistance
• HIIT (High-Intensity Interval Training) — improves insulin sensitivity rapidly
• Aim for 150-300 min/week total
• Walking after meals — significantly reduces blood glucose spikes

💊 **Medications:**
• **Metformin** — improves insulin sensitivity, modest weight effect
• **Inositol** — natural alternative
• GLP-1 agonists (semaglutide/Ozempic) — very effective for PCOS weight loss (newer option)

**Reality check:** With PCOS, sustainable loss of 0.5-1 lb/week is excellent progress. Don't compare yourself to others.

*Source: Obesity Reviews 2023; Metabolism Journal*`,
  },
  // EARLY MENOPAUSE
  {
    id: 'early-menopause-def',
    tags: ['early menopause', 'premature menopause', 'poi', 'ovarian insufficiency', 'what is early menopause'],
    question: 'What is early or premature menopause?',
    answer: `**Early & Premature Menopause** 🌡️

**Definitions:**
• **Premature Ovarian Insufficiency (POI)** — ovaries stop functioning normally before age **40**
• **Early menopause** — menopause occurs between ages **40–45**
• **Perimenopause** — the transition phase (can start in late 30s), lasting 4-10 years
• **Natural menopause** — 12 consecutive months without periods (average age: 51)

**How common is it?**
• POI affects ~1% of women under 40
• Early menopause (40-45) affects ~5% of women

**What happens in the ovaries?**
The ovaries run low on eggs (follicles) prematurely, producing less estrogen and progesterone. This can be complete (menopause) or intermittent (POI — periods can return).

**Important distinction:** POI is NOT the same as menopause in older women — some women with POI still ovulate occasionally and can still conceive naturally.

*Source: European Journal of Endocrinology 2023; NICE POI Guidelines*`,
  },
  {
    id: 'early-menopause-symptoms',
    tags: ['symptoms', 'signs', 'early menopause', 'hot flashes', 'night sweats', 'perimenopause'],
    question: 'What are the symptoms of early menopause?',
    answer: `**Early Menopause Symptoms** 🌡️

**Vasomotor symptoms (most common):**
• **Hot flashes** — sudden intense heat, flushing, sweating (affects 75% of women)
• **Night sweats** — disrupt sleep, lead to fatigue
• **Heart palpitations** during hot flash episodes

**Genitourinary symptoms:**
• Vaginal dryness and discomfort
• Painful intercourse (dyspareunia)
• Urinary urgency, frequency, or UTIs
• Reduced libido

**Psychological & neurological:**
• Mood swings, irritability, anxiety
• Depression
• Brain fog, memory difficulties
• Sleep disturbances/insomnia

**Physical changes:**
• Irregular or stopped periods (the key sign)
• Breast tenderness
• Joint and muscle aches
• Skin changes (dryness, thinning)
• Hair thinning

**Long-term health risks from early estrogen loss:**
• **Osteoporosis** (bone loss accelerates dramatically)
• **Cardiovascular disease** (estrogen is cardioprotective)
• **Cognitive effects** (increased Alzheimer's risk if untreated)

*This is why early diagnosis and HRT are so important for women with POI/early menopause.*

*Source: Menopause Society 2023 Guidelines; Lancet 2022*`,
  },
  {
    id: 'hrt-therapy',
    tags: ['hrt', 'hormone replacement', 'therapy', 'estrogen', 'treatment early menopause', 'hormones'],
    question: 'Should I take hormone replacement therapy (HRT) for early menopause?',
    answer: `**Hormone Replacement Therapy (HRT) for Early Menopause** 💊

**For women with POI or early menopause, the answer is generally: YES.**

Unlike HRT in older postmenopausal women, HRT for young women with POI is **replacing what the body should naturally have** — not adding extra hormones.

**Benefits for women under 45:**
✅ Prevents osteoporosis (dramatically reduces fracture risk)
✅ Protects cardiovascular health
✅ Relieves vasomotor symptoms (hot flashes)
✅ Maintains vaginal health
✅ Preserves cognitive function and reduces dementia risk
✅ Improves quality of life, mood, and energy

**Types of HRT:**
• **Estrogen + progesterone** (if uterus intact) — most common
• **Estrogen-only** (if hysterectomy) 
• **Testosterone** — sometimes added for libido and energy
• **Local estrogen** (cream/pessary) — for vaginal symptoms only

**Is HRT safe?**
The old fears about HRT (from a 2002 WHI study) **do not apply to young women with POI**. The risks of NOT treating far exceed the risks of HRT for this age group.

**How long?** Generally recommended until natural age of menopause (~51)

*Source: NICE POI Guidelines 2023; Menopause 2022; British Menopause Society*`,
  },
  {
    id: 'early-menopause-causes',
    tags: ['cause', 'why', 'reason', 'early menopause', 'poi', 'genetics', 'autoimmune'],
    question: 'What causes premature or early menopause?',
    answer: `**Causes of Premature Ovarian Insufficiency & Early Menopause** 🔬

**Genetic causes (~30% of cases):**
• Turner syndrome (45,X or mosaic)
• Fragile X premutation (FMR1 gene)
• Gene mutations (BMP15, GDF9, FOXL2)
• Family history (if your mother had early menopause, risk is 6x higher)

**Autoimmune causes (~20% of cases):**
• Autoimmune oophoritis — immune system attacks ovarian tissue
• Associated with thyroid disease, Addison's disease, type 1 diabetes
• Detectable via anti-ovarian antibodies

**Iatrogenic (medical treatment):**
• Chemotherapy (especially alkylating agents)
• Pelvic radiation therapy
• Bilateral oophorectomy (surgical removal of ovaries)
• Some medications

**Idiopathic (~50% of cases):**
• No identifiable cause found
• Likely a combination of genetic predisposition + environmental factors

**Environmental factors (emerging research):**
• Smoking — shown to reduce menopause age by 1-2 years
• Endocrine-disrupting chemicals (BPA, phthalates, pesticides)
• Severe chronic stress

**Who to see:** Reproductive endocrinologist + genetic counseling if POI is diagnosed

*Source: Human Reproduction Update 2022; Journal of Ovarian Research*`,
  },
  {
    id: 'pcos-menopause-link',
    tags: ['pcos menopause', 'both', 'connection', 'link', 'pcos and menopause', 'related'],
    question: 'Is there a connection between PCOS and menopause?',
    answer: `**The PCOS–Menopause Connection** 🔗

**The relationship is complex and fascinating:**

**Good news for PCOS women:**
• Women with PCOS tend to enter menopause **2-4 years later** than average (around age 51-55)
• Higher AMH levels in PCOS = larger ovarian reserve = potentially later menopause
• PCOS women may experience **fewer severe hot flashes** (higher baseline androgens provide some estrogen conversion)

**Changing symptoms at perimenopause:**
• PCOS symptoms often change as estrogen declines
• Testosterone may proportionally increase → more androgenic symptoms temporarily
• Insulin resistance typically worsens at perimenopause

**Shared long-term risks:**
Both PCOS and early menopause elevate risk of:
• **Type 2 diabetes** — significant risk
• **Cardiovascular disease** — major concern for both
• **Metabolic syndrome**

**Managing the transition:**
• PCOS women should continue monitoring metabolic health through perimenopause
• Some medications change at menopause (OCP → HRT if needed)
• Lifestyle strategies remain the same

*Source: Journal of Clinical Endocrinology & Metabolism 2021; Menopause 2023*`,
  },
  {
    id: 'cycle-tracking',
    tags: ['track', 'period', 'cycle', 'app', 'calendar', 'monitor', 'log'],
    question: 'How should I track my menstrual cycle with PCOS?',
    answer: `**Menstrual Cycle Tracking for PCOS** 📅

**Why tracking matters:**
• Helps you and your doctor assess cycle irregularity patterns
• Identifies any spontaneous ovulation
• Tracks treatment response
• Essential for fertility planning

**What to track daily:**
• Period start/end dates and flow heaviness
• Spotting or mid-cycle bleeding
• Physical symptoms: bloating, cramps, breast tenderness
• Mood and energy levels
• Cervical mucus (indicates ovulation approach)
• BBT (Basal Body Temperature) — rises ~0.5°F after ovulation

**Recommended apps:**
• **Clue** — science-based, PCOS-friendly
• **Natural Cycles** — FDA-cleared, good BBT integration
• **Premom** — excellent for OPK (ovulation predictor kit) tracking
• **Flo** — user-friendly, symptom tracking

**Ovulation testing with PCOS:**
• Standard OPKs may give false positives (LH is naturally elevated in PCOS)
• Consider: quantitative urine LH monitoring or progesterone blood test (day 21)
• Transvaginal ultrasound is gold standard for confirming ovulation

**When to seek help:**
• No period for 3+ months
• Cycles consistently >45 days
• Planning to conceive

*Source: ACOG PCOS Guidance 2018; Obstetrics & Gynecology*`,
  },
  {
    id: 'pcos-skin',
    tags: ['skin', 'acne', 'dark patches', 'acanthosis', 'skin darkening', 'pimples'],
    question: 'How does PCOS affect the skin?',
    answer: `**PCOS & Skin Changes** ✨

**1. Acne (affects 30-50% of PCOS women)**
*Cause: Elevated androgens → increased sebum production*
• Appears on jaw, chin, cheeks, back, chest
• Often cystic and deep
• Worsens premenstrually

Treatment:
• Spironolactone (most effective for hormonal acne)
• Combined OCP
• Topical: tretinoin, benzoyl peroxide, niacinamide
• Dietary: low-GI diet reduces androgen-driven sebum

**2. Acanthosis Nigricans (skin darkening)**
*Cause: Insulin resistance → skin cells proliferate*
• Dark, velvety patches in neck folds, armpits, groin, under breasts
• A VISIBLE sign of insulin resistance
• Improves with insulin-sensitizing treatment (metformin, lifestyle)

**3. Skin Tags**
• Small, soft skin growths in areas of friction
• Also associated with insulin resistance

**4. Keratosis Pilaris**
• Small bumps on upper arms, thighs
• More common in insulin-resistant states

**General skincare tips for PCOS:**
✅ Non-comedogenic, gentle cleansers
✅ Niacinamide — reduces sebum, brightens dark spots
✅ Vitamin C serum — addresses hyperpigmentation
✅ SPF 50 daily — prevents worsening of dark patches

*Source: Journal of Dermatology 2022; British Journal of Dermatology*`,
  },
  {
    id: 'cystercycle-about',
    tags: ['cystercycle', 'about', 'website', 'platform', 'who', 'help'],
    question: 'What is CysterCycle?',
    answer: `**Welcome to CysterCycle!** 🌸

CysterCycle is a dedicated women's health platform for those living with **PCOS** (Polycystic Ovary Syndrome) and **Early Menopause / Premature Ovarian Insufficiency**.

**What we offer:**

🔬 **AI Prediction System** — Assess your PCOS risk using our ML-powered tool (text symptoms + image analysis)

💬 **Smart Chatbot (that's me!)** — Get instant, evidence-based answers to your questions about PCOS and menopause

👭 **Community Forum** — Connect with other women, share experiences, support each other (like Discord, but for our cysters!)

📚 **Learn Hub** — Articles, guides, and resources written for women, by women

**Our mission:**
To empower every woman with the knowledge, tools, and community support she needs to navigate PCOS and menopause confidently.

**Important:** CysterCycle is an educational platform. Always consult a qualified healthcare provider for medical diagnosis and treatment.

You are not alone. There are 200+ million women worldwide living with PCOS. Welcome to your cyster community 💜`,
  },
];

// ==============================
// TF-IDF RETRIEVAL ENGINE
// ==============================

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2);
}

function computeTFIDF(query, doc) {
  const queryTokens = tokenize(query);
  const docText = (doc.question + ' ' + doc.tags.join(' ') + ' ' + doc.answer).toLowerCase();
  const docTokens = tokenize(docText);

  let score = 0;

  for (const token of queryTokens) {
    // Exact tag match — high weight
    if (doc.tags.some(tag => tag.includes(token) || token.includes(tag))) {
      score += 3.0;
    }
    // Question match
    if (doc.question.toLowerCase().includes(token)) {
      score += 2.0;
    }
    // Answer match
    const termFreq = docTokens.filter(t => t === token).length;
    score += termFreq * 0.5;
  }

  return score;
}

function cosineSimilarity(query, docText) {
  const queryWords = new Set(tokenize(query));
  const docWords = new Set(tokenize(docText));
  const intersection = [...queryWords].filter(w => docWords.has(w)).length;
  if (queryWords.size === 0 || docWords.size === 0) return 0;
  return intersection / Math.sqrt(queryWords.size * docWords.size);
}

/**
 * Retrieve the most relevant knowledge base entry for a user query
 */
function retrieveRelevantDocs(query, topK = 3) {
  const scored = knowledgeBase.map(doc => {
    const tfidf = computeTFIDF(query, doc);
    const cosine = cosineSimilarity(query, doc.question + ' ' + doc.tags.join(' '));
    return { doc, score: tfidf * 0.7 + cosine * 0.3 };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .filter(item => item.score > 0.1);
}

// ==============================
// RESPONSE GENERATION
// ==============================
const GREETINGS = ['hello', 'hi', 'hey', 'good morning', 'good evening', 'good afternoon', 'namaste'];
const THANKS = ['thank', 'thanks', 'thank you', 'appreciate', 'helpful', 'great'];

function isGreeting(query) {
  return GREETINGS.some(g => query.toLowerCase().trim().startsWith(g));
}

function isThanks(query) {
  return THANKS.some(t => query.toLowerCase().includes(t));
}

const greetingResponses = [
  `Hello, Cyster! 🌸 I'm **CysterBot**, your PCOS & menopause companion. I'm here to answer any questions you have about PCOS, early menopause, symptoms, treatments, diet, fertility, and more.\n\nWhat would you like to know today?`,
  `Hi there! 💜 Welcome to CysterCycle. I'm here to support you with evidence-based information about PCOS and early menopause.\n\nFeel free to ask me anything — there are no silly questions when it comes to your health!`,
  `Hey Cyster! 🌺 I'm so glad you're here. Whether you're newly diagnosed, seeking answers, or just looking for support — I've got you.\n\nWhat's on your mind today?`,
];

const thankResponses = [
  `You're so welcome! 🌸 Remember, you're not alone in this journey. Is there anything else I can help you with?`,
  `Happy to help, Cyster! 💜 Your health questions matter. Don't hesitate to ask more!`,
  `Anytime! 🌺 That's what I'm here for. Stay strong and take care of yourself!`,
];

function formatMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^• (.*)/gm, '<li>$1</li>')
    .replace(/^✅ (.*)/gm, '<li class="positive">✅ $1</li>')
    .replace(/^❌ (.*)/gm, '<li class="negative">❌ $1</li>')
    .replace(/^(\d+)\. (.*)/gm, '<li>$2</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>');
}

const fallbackResponses = [
  `I don't have specific information about that, but I'm here to help with PCOS and early menopause questions! 🌸\n\nTry asking me about:\n• PCOS symptoms or treatment\n• Early menopause signs\n• Fertility and PCOS\n• Diet and lifestyle tips\n• Hormonal therapy\n\nOr visit the **Learn Hub** for our full article library!`,
  `Hmm, I'm not quite sure about that one. My expertise is in PCOS and early menopause. 💜\n\nSome popular questions:\n• "What is PCOS?"\n• "How to lose weight with PCOS?"\n• "What is premature menopause?"\n• "Can I get pregnant with PCOS?"\n\nFor specific medical advice, please consult a healthcare provider.`,
];

/**
 * Main chatbot query function
 * @param {string} userQuery
 * @returns {Object} { answer: string, sources: string[], confidence: number }
 */
export function queryChatbot(userQuery) {
  if (!userQuery || userQuery.trim().length === 0) {
    return { answer: greetingResponses[0], sources: [], confidence: 1.0 };
  }

  if (isGreeting(userQuery)) {
    const resp = greetingResponses[Math.floor(Math.random() * greetingResponses.length)];
    return { answer: resp, sources: [], confidence: 1.0 };
  }

  if (isThanks(userQuery)) {
    const resp = thankResponses[Math.floor(Math.random() * thankResponses.length)];
    return { answer: resp, sources: [], confidence: 1.0 };
  }

  const results = retrieveRelevantDocs(userQuery);

  if (results.length === 0 || results[0].score < 0.5) {
    const fallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    return { answer: fallback, sources: [], confidence: 0.1 };
  }

  const best = results[0];
  return {
    answer: best.doc.answer,
    sources: [`CysterCycle Medical Knowledge Base — ${best.doc.question}`],
    confidence: Math.min(0.99, best.score / 10),
  };
}

// Suggested questions for UI chips
export const suggestedQuestions = [
  'What is PCOS?',
  'What are PCOS symptoms?',
  'Can I get pregnant with PCOS?',
  'Best diet for PCOS?',
  'What is early menopause?',
  'Should I take HRT?',
  'How is PCOS diagnosed?',
  'PCOS and mental health?',
  'How to lose weight with PCOS?',
  'PCOS hair loss treatment?',
];
