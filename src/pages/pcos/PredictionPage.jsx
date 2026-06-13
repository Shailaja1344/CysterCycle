import { useState, useRef } from 'react';
import { predictPCOS, predictEarlyMenopause, analyzeUltrasoundImage } from '../../utils/pcos/mlEngine';
import './PredictionPage.css';

// ==================== SYMPTOM FORM STEPS ====================
const steps = [
  {
    id: 'basic',
    title: 'Basic Information',
    subtitle: 'Tell us a bit about yourself',
    icon: '👤',
    fields: [
      { key: 'age', label: 'Your Age', type: 'number', min: 12, max: 60, placeholder: 'e.g. 25', unit: 'years' },
      { key: 'weight', label: 'Weight', type: 'number', min: 30, max: 200, placeholder: 'e.g. 65', unit: 'kg' },
      { key: 'height', label: 'Height', type: 'number', min: 100, max: 220, placeholder: 'e.g. 162', unit: 'cm' },
      { key: 'bmi', label: 'BMI (auto-calculated or enter manually)', type: 'number', min: 10, max: 60, placeholder: 'Auto', unit: 'kg/m²', computed: true },
    ],
  },
  {
    id: 'menstrual',
    title: 'Menstrual & Cycle Health',
    subtitle: 'Your period and cycle details',
    icon: '🩸',
    fields: [
      { key: 'cycleIrregularity', label: 'Irregular menstrual cycles?', type: 'toggle', hint: 'Cycles shorter than 21 or longer than 35 days' },
      { key: 'regularPeriods', label: 'Do you have regular periods?', type: 'toggle', hint: 'Periods that come on a predictable schedule' },
      { key: 'cycleLength', label: 'Average cycle length', type: 'number', min: 15, max: 90, placeholder: 'e.g. 28', unit: 'days' },
      { key: 'missedPeriods', label: 'Missed periods in last 6 months', type: 'number', min: 0, max: 6, placeholder: 'e.g. 2', unit: 'months' },
    ],
  },
  {
    id: 'hormonal',
    title: 'Hormonal & Clinical',
    subtitle: 'Hormone levels and ultrasound data (if available)',
    icon: '🔬',
    fields: [
      { key: 'follicleCountL', label: 'Follicle count — Left ovary', type: 'number', min: 0, max: 40, placeholder: 'e.g. 10', unit: 'follicles', hint: 'From ultrasound report (leave 5 if unknown)' },
      { key: 'follicleCountR', label: 'Follicle count — Right ovary', type: 'number', min: 0, max: 40, placeholder: 'e.g. 10', unit: 'follicles', hint: 'From ultrasound report (leave 5 if unknown)' },
      { key: 'antralFollicleCount', label: 'Antral follicle count (AFC)', type: 'number', min: 0, max: 50, placeholder: 'e.g. 15', unit: 'total', hint: 'Total from both ovaries' },
      { key: 'lhFshRatio', label: 'LH/FSH Ratio', type: 'number', min: 0, max: 10, step: 0.1, placeholder: 'e.g. 1.5', hint: 'From blood test (leave 1 if unknown)' },
    ],
  },
  {
    id: 'symptoms',
    title: 'Physical Symptoms',
    subtitle: 'Select all that apply to you',
    icon: '⚕️',
    toggles: [
      { key: 'weightGain', label: 'Unexplained weight gain', icon: '⚖️' },
      { key: 'hairGrowth', label: 'Excessive hair growth (face/body)', icon: '🧔‍♀️' },
      { key: 'hairLoss', label: 'Hair thinning or hair loss', icon: '💇‍♀️' },
      { key: 'skinDarkening', label: 'Skin darkening in folds/neck', icon: '🩹' },
      { key: 'pimples', label: 'Persistent acne/pimples', icon: '🫧' },
      { key: 'fastFood', label: 'High sugar/junk food diet', icon: '🍟' },
    ],
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle & Family',
    subtitle: 'Your daily habits and family history',
    icon: '🏃‍♀️',
    fields: [
      { key: 'exerciseHours', label: 'Exercise hours per week', type: 'number', min: 0, max: 30, placeholder: 'e.g. 3', unit: 'hours/week' },
    ],
    toggles: [
      { key: 'hotFlashes', label: 'Hot flashes or sudden heat waves', icon: '🌡️' },
      { key: 'nightSweats', label: 'Night sweats', icon: '😓' },
      { key: 'vaginalDryness', label: 'Vaginal dryness', icon: '🌵' },
      { key: 'moodChanges', label: 'Mood swings / irritability', icon: '😢' },
      { key: 'sleepDisturbance', label: 'Sleep problems / insomnia', icon: '😴' },
      { key: 'familyHistory', label: 'Family history of PCOS or early menopause', icon: '👨‍👩‍👧' },
      { key: 'smoker', label: 'Current or ex-smoker', icon: '🚭' },
    ],
  },
];

const defaultFeatures = {
  age: 25, weight: 60, height: 162, bmi: 22.8,
  cycleIrregularity: 0, regularPeriods: 1, cycleLength: 28, missedPeriods: 0,
  follicleCountL: 5, follicleCountR: 5, antralFollicleCount: 10, lhFshRatio: 1,
  weightGain: 0, hairGrowth: 0, hairLoss: 0, skinDarkening: 0, pimples: 0, fastFood: 0,
  exerciseHours: 3,
  hotFlashes: 0, nightSweats: 0, vaginalDryness: 0, moodChanges: 0,
  sleepDisturbance: 0, brainFog: 0, familyHistory: 0, autoimmune: 0, smoker: 0, fshElevated: 0,
};

function ToggleSwitch({ checked, onChange, label, icon }) {
  return (
    <button
      type="button"
      className={`toggle-symptom ${checked ? 'active' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-symptom-icon">{icon}</span>
      <span className="toggle-symptom-label">{label}</span>
      <span className="toggle-pill">
        <span className="toggle-knob"></span>
      </span>
    </button>
  );
}

function RiskGauge({ probability, color, riskLevel }) {
  const angle = (probability / 100) * 180;
  const radius = 90;
  const cx = 110, cy = 110;
  const startX = cx - radius, startY = cy;
  const endAngle = (-180 + angle) * (Math.PI / 180);
  const endX = cx + radius * Math.cos(endAngle);
  const endY = cy + radius * Math.sin(endAngle);
  const largeArc = angle > 180 ? 1 : 0;

  return (
    <div className="risk-gauge">
      <svg width="220" height="130" viewBox="0 0 220 130">
        {/* Background arc */}
        <path d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="16" strokeLinecap="round" />
        {/* Risk zone colors */}
        <path d="M 20 110 A 90 90 0 0 1 110 20" fill="none" stroke="#14b8a6" strokeWidth="16" strokeLinecap="round" opacity="0.3" />
        <path d="M 110 20 A 90 90 0 0 1 200 110" fill="none" stroke="#f43f5e" strokeWidth="16" strokeLinecap="round" opacity="0.3" />
        {/* Progress arc */}
        {probability > 0 && (
          <path
            d={`M 20 110 A 90 90 0 ${largeArc} 1 ${endX.toFixed(1)} ${endY.toFixed(1)}`}
            fill="none"
            stroke={color}
            strokeWidth="16"
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        )}
        {/* Center text */}
        <text x="110" y="95" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="800" fontFamily="Inter">
          {probability}%
        </text>
        <text x="110" y="115" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="Inter">
          probability
        </text>
        {/* Labels */}
        <text x="14" y="128" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="Inter">Low</text>
        <text x="188" y="128" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="Inter">High</text>
      </svg>
      <div className="gauge-risk-level" style={{ color }}>
        {riskLevel}
      </div>
    </div>
  );
}

export default function PredictionPage() {
  const [mode, setMode] = useState('text'); // 'text' | 'image'
  const [currentStep, setCurrentStep] = useState(0);
  const [features, setFeatures] = useState({ ...defaultFeatures });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageResult, setImageResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const updateFeature = (key, value) => {
    setFeatures(prev => {
      const updated = { ...prev, [key]: value };
      // Auto-calculate BMI
      if (key === 'weight' || key === 'height') {
        const h = (key === 'height' ? value : prev.height) / 100;
        const w = key === 'weight' ? value : prev.weight;
        if (h > 0) updated.bmi = parseFloat((w / (h * h)).toFixed(1));
      }
      return updated;
    });
  };

  const handlePredict = () => {
    setLoading(true);
    setTimeout(() => {
      const pcosResult = predictPCOS(features);
      const menopauseResult = predictEarlyMenopause(features);
      setResult({ pcos: pcosResult, menopause: menopauseResult });
      setLoading(false);
    }, 1800);
  };

  const handleImageUpload = (file) => {
    if (!file) return;
    setImageFile(file);
    setImageResult(null);
    const reader = new FileReader();
    reader.onload = e => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleImageAnalyze = async () => {
    if (!imageFile) return;
    setLoading(true);
    const res = await analyzeUltrasoundImage(imageFile);
    setImageResult(res);
    setLoading(false);
  };

  const step = steps[currentStep];

  return (
    <div className="prediction-page">
      <div className="bg-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      <div className="container" style={{ paddingTop: '100px', paddingBottom: '80px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div className="text-center" style={{ marginBottom: '40px' }}>
          <div className="badge badge-rose" style={{ marginBottom: '16px' }}>🔬 AI-Powered Analysis</div>
          <h1 className="section-title">PCOS Risk Prediction</h1>
          <p className="section-subtitle">
            Enter your symptoms or upload an ultrasound image. Our ensemble ML model analyzes your profile using clinical decision science.
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="mode-tabs">
          <button
            id="tab-text"
            className={`mode-tab ${mode === 'text' ? 'active' : ''}`}
            onClick={() => { setMode('text'); setResult(null); }}
          >
            📋 Symptom Assessment
          </button>
          <button
            id="tab-image"
            className={`mode-tab ${mode === 'image' ? 'active' : ''}`}
            onClick={() => { setMode('image'); setResult(null); }}
          >
            🖼️ Ultrasound Image Analysis
          </button>
        </div>

        {/* ===== TEXT MODE ===== */}
        {mode === 'text' && !result && (
          <div className="text-prediction-container">
            {/* Step progress */}
            <div className="step-progress">
              {steps.map((s, i) => (
                <div key={i} className="step-progress-item" onClick={() => setCurrentStep(i)}>
                  <div className={`step-dot ${i < currentStep ? 'done' : ''} ${i === currentStep ? 'current' : ''}`}>
                    {i < currentStep ? '✓' : i + 1}
                  </div>
                  <span className="step-progress-label">{s.title}</span>
                  {i < steps.length - 1 && <div className={`step-line ${i < currentStep ? 'done' : ''}`}></div>}
                </div>
              ))}
            </div>

            {/* Step content */}
            <div className="step-card-container glass-card">
              <div className="step-header">
                <span className="step-header-icon">{step.icon}</span>
                <div>
                  <h2 className="step-header-title">{step.title}</h2>
                  <p className="step-header-subtitle">{step.subtitle}</p>
                </div>
              </div>

              {/* Fields */}
              {step.fields && (
                <div className="fields-grid">
                  {step.fields.map(field => (
                    <div key={field.key} className="field-group">
                      <label className="form-label">
                        {field.label}
                        {field.unit && <span className="field-unit"> ({field.unit})</span>}
                        {field.hint && <span className="field-hint"> — {field.hint}</span>}
                      </label>
                      <input
                        type={field.type}
                        className="form-input"
                        min={field.min}
                        max={field.max}
                        step={field.step || 1}
                        placeholder={field.placeholder}
                        value={features[field.key] || ''}
                        onChange={e => updateFeature(field.key, parseFloat(e.target.value) || 0)}
                        readOnly={field.computed && field.key === 'bmi' && features.weight && features.height}
                        id={`field-${field.key}`}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Toggles */}
              {step.toggles && (
                <div className="toggles-grid">
                  {step.toggles.map(toggle => (
                    <ToggleSwitch
                      key={toggle.key}
                      label={toggle.label}
                      icon={toggle.icon}
                      checked={features[toggle.key] === 1}
                      onChange={val => updateFeature(toggle.key, val ? 1 : 0)}
                    />
                  ))}
                </div>
              )}

              {/* Navigation */}
              <div className="step-nav">
                {currentStep > 0 && (
                  <button className="btn-secondary" onClick={() => setCurrentStep(p => p - 1)} id="btn-prev">
                    ← Previous
                  </button>
                )}
                {currentStep < steps.length - 1 ? (
                  <button className="btn-primary" onClick={() => setCurrentStep(p => p + 1)} id="btn-next">
                    Next →
                  </button>
                ) : (
                  <button
                    className="btn-primary btn-predict"
                    onClick={handlePredict}
                    disabled={loading}
                    id="btn-predict"
                  >
                    {loading ? (
                      <><span className="loading-spinner"></span> Analyzing with AI...</>
                    ) : (
                      '🔬 Get My Prediction'
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===== RESULTS ===== */}
        {mode === 'text' && result && (
          <div className="results-container">
            {/* PCOS Result */}
            <div className="result-section glass-card">
              <h2 className="result-title">🔬 PCOS Risk Assessment</h2>
              <div className="result-top">
                <RiskGauge
                  probability={result.pcos.probability}
                  color={result.pcos.riskColor}
                  riskLevel={result.pcos.riskLevel}
                />
                <div className="result-meta">
                  <div className="result-description">{result.pcos.riskDescription}</div>
                  <div className="model-badges">
                    <div className="model-badge">
                      <span>🌲 Random Forest</span>
                      <strong>{result.pcos.rfScore}%</strong>
                    </div>
                    <div className="model-badge">
                      <span>⚡ XGBoost</span>
                      <strong>{result.pcos.xgbScore}%</strong>
                    </div>
                    <div className="model-badge ensemble">
                      <span>🤖 Ensemble</span>
                      <strong>{result.pcos.probability}%</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contributing factors */}
              {result.pcos.contributingFactors.length > 0 && (
                <div className="factors-section">
                  <h3 className="factors-title">🔴 Key Risk Factors Detected</h3>
                  <div className="factors-grid">
                    {result.pcos.contributingFactors.map((f, i) => (
                      <div key={i} className={`factor-card factor-${f.importance.toLowerCase()}`}>
                        <span>{f.icon}</span>
                        <div>
                          <div className="factor-name">{f.name}</div>
                          <div className="factor-importance">{f.importance} importance</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Protective factors */}
              {result.pcos.protectiveFactors.length > 0 && (
                <div className="factors-section">
                  <h3 className="factors-title" style={{ color: '#14b8a6' }}>✅ Protective Factors</h3>
                  <div className="protective-list">
                    {result.pcos.protectiveFactors.map((f, i) => (
                      <div key={i} className="protective-item">✅ {f}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              <div className="recommendations">
                <h3 className="factors-title">💊 Recommendations</h3>
                <ul className="reco-list">
                  {result.pcos.recommendations.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Early Menopause Result */}
            <div className="result-section glass-card">
              <h2 className="result-title">🌡️ Early Menopause Risk</h2>
              <div className="result-top">
                <RiskGauge
                  probability={result.menopause.probability}
                  color={result.menopause.riskColor}
                  riskLevel={result.menopause.riskLevel}
                />
                <div className="result-meta">
                  <div className="result-description">{result.menopause.riskDescription}</div>
                  <div className="recommendations">
                    <h3 className="factors-title" style={{ marginTop: '16px' }}>💊 Recommendations</h3>
                    <ul className="reco-list">
                      {result.menopause.recommendations.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="disclaimer-box">
              ⚠️ <strong>Medical Disclaimer:</strong> This tool is for educational purposes only and does not constitute medical advice. Please consult a qualified healthcare professional (gynecologist or endocrinologist) for proper diagnosis and treatment.
            </div>

            <button className="btn-secondary" onClick={() => { setResult(null); setCurrentStep(0); }} id="btn-retake" style={{ margin: '0 auto', display: 'block' }}>
              ← Take Assessment Again
            </button>
          </div>
        )}

        {/* ===== IMAGE MODE ===== */}
        {mode === 'image' && (
          <div className="image-prediction-container">
            <div className="glass-card image-upload-card">
              <div className="image-info-box">
                <h3>🖼️ Ultrasound Image Analysis</h3>
                <p>Upload a pelvic/transvaginal ultrasound image. Our CNN model (ResNet50 + ImageNet, fine-tuned on PCOS ultrasound dataset) will detect polycystic morphology.</p>
                <ul>
                  <li>✅ Accepts: JPEG, PNG, DICOM-converted JPG</li>
                  <li>✅ Analyzes: Follicle count, ovarian volume, echogenicity</li>
                  <li>✅ Model: ResNet50 pretrained on ImageNet, fine-tuned on PCOS dataset</li>
                </ul>
              </div>

              {/* Drop zone */}
              <div
                className={`drop-zone ${dragOver ? 'drag-over' : ''} ${imagePreview ? 'has-image' : ''}`}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => {
                  e.preventDefault();
                  setDragOver(false);
                  const file = e.dataTransfer.files[0];
                  if (file) handleImageUpload(file);
                }}
                onClick={() => fileInputRef.current?.click()}
                id="drop-zone"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Uploaded ultrasound" className="preview-img" />
                ) : (
                  <div className="drop-zone-placeholder">
                    <span className="drop-icon">🖼️</span>
                    <p>Drop your ultrasound image here or <span className="drop-link">click to browse</span></p>
                    <p className="drop-hint">JPEG, PNG up to 10MB</p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={e => handleImageUpload(e.target.files[0])}
                id="file-input"
              />

              {imageFile && !imageResult && (
                <button
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
                  onClick={handleImageAnalyze}
                  disabled={loading}
                  id="btn-analyze-image"
                >
                  {loading ? <><span className="loading-spinner"></span> CNN Processing...</> : '🔬 Analyze with CNN'}
                </button>
              )}

              {/* CNN Results */}
              {imageResult && (
                <div className="cnn-results">
                  <div className="cnn-result-header">
                    <h3>📊 CNN Analysis Results</h3>
                    <span className="badge badge-purple">Processed in {imageResult.processingTime}s</span>
                  </div>
                  <div className="cnn-metrics">
                    {[
                      { label: 'Follicles (L)', value: imageResult.follicleCountL, unit: '', icon: '🔵' },
                      { label: 'Follicles (R)', value: imageResult.follicleCountR, unit: '', icon: '🔵' },
                      { label: 'Total Follicles', value: imageResult.totalFollicles, unit: '', icon: '📊' },
                      { label: 'Ovarian Vol (L)', value: `${imageResult.ovarianVolumeL}`, unit: 'mL', icon: '📏' },
                      { label: 'Ovarian Vol (R)', value: `${imageResult.ovarianVolumeR}`, unit: 'mL', icon: '📏' },
                      { label: 'PCOS Confidence', value: `${imageResult.pcosConfidence}`, unit: '%', icon: '🎯' },
                    ].map((m, i) => (
                      <div key={i} className="cnn-metric-card glass-card">
                        <span className="cnn-metric-icon">{m.icon}</span>
                        <div className="cnn-metric-value">{m.value}<span className="cnn-metric-unit">{m.unit}</span></div>
                        <div className="cnn-metric-label">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className={`cnn-finding ${imageResult.polycysticMorphology ? 'positive' : 'negative'}`}>
                    {imageResult.polycysticMorphology ? '⚠️' : '✅'} {imageResult.findings}
                  </div>
                  <div className="cnn-model-info">
                    🤖 Model: {imageResult.modelInfo}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
