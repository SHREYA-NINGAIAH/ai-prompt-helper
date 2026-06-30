import { useState, useRef } from 'react'

// ─────────────────────────────────────────────
//  Rule-based prompt templates per category
// ─────────────────────────────────────────────
const templates = {
  study: (input) =>
    `Act as an expert tutor and educator. I need help understanding the following topic:\n\n"${input}"\n\nPlease:\n1. Explain the concept in simple, beginner-friendly language\n2. Use a real-world analogy to make it relatable\n3. Provide a step-by-step breakdown\n4. Highlight key terms and definitions\n5. Suggest 2–3 follow-up questions I should explore next`,

  coding: (input) =>
    `Act as a senior software developer and code mentor. Help me with the following task:\n\n"${input}"\n\nPlease:\n1. Explain the approach and reasoning before writing code\n2. Provide clean, well-commented code with a modern best-practice style\n3. Walk through the solution step by step\n4. Mention edge cases and common mistakes to avoid\n5. Suggest any tools, libraries, or patterns that could help`,

  business: (input) =>
    `Act as a seasoned business strategist and consultant. I need your expert advice on:\n\n"${input}"\n\nPlease:\n1. Analyze the situation from multiple business perspectives\n2. Provide a clear, structured recommendation with rationale\n3. Outline potential risks and how to mitigate them\n4. Suggest measurable KPIs or success metrics\n5. Give a brief action plan with priorities`,

  design: (input) =>
    `Act as an experienced UX/UI designer with a strong visual design background. I need help with:\n\n"${input}"\n\nPlease:\n1. Describe the design approach and key principles to apply\n2. Suggest a color palette, typography, and layout direction\n3. Explain how to improve usability and user experience\n4. Recommend tools and resources (Figma, inspiration sites, etc.)\n5. Provide dos and don'ts for this design challenge`,

  general: (input) =>
    `Act as a knowledgeable and helpful expert assistant. I need your help with:\n\n"${input}"\n\nPlease:\n1. Understand the full context of my request and clarify if needed\n2. Provide a thorough, well-structured response\n3. Use bullet points or numbered lists where helpful\n4. Include relevant examples or references\n5. Conclude with actionable next steps I can take`,
}

const categoryMeta = {
  study: { label: '📚 Study', color: '#7c3aed' },
  coding: { label: '💻 Coding', color: '#0ea5e9' },
  business: { label: '💼 Business', color: '#10b981' },
  design: { label: '🎨 Design', color: '#f59e0b' },
  general: { label: '🌐 General', color: '#6366f1' },
}

const tips = [
  {
    icon: '🎯',
    title: 'Be Specific',
    desc: 'Vague prompts get vague answers. Define exactly what you need — topic, format, depth.',
  },
  {
    icon: '📋',
    title: 'Mention Output Format',
    desc: 'Tell the AI how to respond: bullet list, essay, code, table, numbered steps, etc.',
  },
  {
    icon: '🗂️',
    title: 'Add Context',
    desc: 'Share your background, skill level, or purpose so the AI can tailor its response.',
  },
  {
    icon: '🎭',
    title: 'Define a Role',
    desc: 'Assign a persona: "Act as a senior engineer" or "You are a marketing expert."',
  },
  {
    icon: '⛔',
    title: 'Add Constraints',
    desc: 'Set limits: word count, language, audience level, or what to avoid.',
  },
]

export default function App() {
  const [prompt, setPrompt] = useState('')
  const [category, setCategory] = useState('general')
  const [improved, setImproved] = useState('')
  const [copied, setCopied] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [charCount, setCharCount] = useState(0)
  const outputRef = useRef(null)

  const handlePromptChange = (e) => {
    setPrompt(e.target.value)
    setCharCount(e.target.value.length)
  }

  const handleImprove = () => {
    const trimmed = prompt.trim()
    if (!trimmed) return

    setIsGenerating(true)
    setImproved('')

    // Simulate a short "AI thinking" delay for UX
    setTimeout(() => {
      const result = templates[category](trimmed)
      setImproved(result)
      setIsGenerating(false)
      setTimeout(() => {
        outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }, 800)
  }

  const handleCopy = () => {
    if (!improved) return
    navigator.clipboard.writeText(improved).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleReset = () => {
    setPrompt('')
    setImproved('')
    setCopied(false)
    setCharCount(0)
  }

  const scrollToInput = () => {
    document.getElementById('prompt-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app">
      {/* ─── Floating particles background ─── */}
      <div className="bg-particles" aria-hidden="true">
        {[...Array(20)].map((_, i) => (
          <span key={i} className={`particle particle-${i + 1}`} />
        ))}
      </div>

      {/* ─── Navbar ─── */}
      <nav className="navbar">
        <div className="nav-brand">
          <span className="nav-logo">✨</span>
          <span className="nav-title">AI Prompt Helper</span>
        </div>
        <div className="nav-links">
          <a href="#prompt-section" className="nav-link">Try It</a>
          <a href="#tips-section" className="nav-link">Tips</a>
          <a href="#about-section" className="nav-link">About</a>
        </div>
      </nav>

      {/* ─────────────────────────────
           SECTION 1: HERO
         ───────────────────────────── */}
      <section className="hero-section" id="hero">
        <div className="hero-badge">
          <span className="badge-dot" />
          Prompt Engineering Made Easy
        </div>
        <h1 className="hero-title">
          AI Prompt
          <span className="gradient-text"> Helper</span>
        </h1>
        <p className="hero-subtitle">
          Convert simple, rough prompts into <strong>clear, powerful, and structured</strong> prompts
          that get you better results from any AI tool.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={scrollToInput} id="start-btn">
            <span>🚀</span> Start Improving
          </button>
          <a href="#tips-section" className="btn btn-ghost">
            <span>💡</span> View Tips
          </a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <strong>5</strong> Categories
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <strong>100%</strong> Free
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <strong>No</strong> API Key
          </div>
        </div>
      </section>

      {/* ─────────────────────────────
           SECTION 2: PROMPT INPUT
         ───────────────────────────── */}
      <section className="prompt-section" id="prompt-section">
        <div className="section-header">
          <h2 className="section-title">Improve Your Prompt</h2>
          <p className="section-subtitle">
            Enter your rough idea and select a category — we'll turn it into a structured, effective prompt.
          </p>
        </div>

        <div className="input-card">
          {/* Category selector */}
          <div className="field-group">
            <label className="field-label" htmlFor="category-select">
              📂 Select Category
            </label>
            <div className="category-pills">
              {Object.entries(categoryMeta).map(([key, meta]) => (
                <button
                  key={key}
                  id={`cat-${key}`}
                  className={`category-pill ${category === key ? 'active' : ''}`}
                  onClick={() => setCategory(key)}
                  style={{ '--pill-color': meta.color }}
                >
                  {meta.label}
                </button>
              ))}
            </div>
          </div>

          {/* Textarea */}
          <div className="field-group">
            <label className="field-label" htmlFor="prompt-input">
              ✏️ Your Rough Prompt
            </label>
            <div className="textarea-wrapper">
              <textarea
                id="prompt-input"
                className="prompt-textarea"
                rows={6}
                placeholder="e.g. explain recursion, or help me write a cold email, or design a landing page..."
                value={prompt}
                onChange={handlePromptChange}
                maxLength={500}
              />
              <div className="char-counter">{charCount}/500</div>
            </div>
          </div>

          <button
            className="btn btn-primary btn-full"
            onClick={handleImprove}
            disabled={!prompt.trim() || isGenerating}
            id="improve-btn"
          >
            {isGenerating ? (
              <>
                <span className="spinner" /> Crafting prompt…
              </>
            ) : (
              <>
                <span>✨</span> Improve Prompt
              </>
            )}
          </button>
        </div>
      </section>

      {/* ─────────────────────────────
           SECTION 3: OUTPUT
         ───────────────────────────── */}
      {(improved || isGenerating) && (
        <section className="output-section" id="output-section" ref={outputRef}>
          <div className="section-header">
            <h2 className="section-title">Your Improved Prompt</h2>
            <p className="section-subtitle">
              Copy this and use it directly in ChatGPT, Gemini, Claude, or any AI tool.
            </p>
          </div>

          <div className="output-card">
            <div className="output-header">
              <div className="output-badge" style={{ '--pill-color': categoryMeta[category].color }}>
                {categoryMeta[category].label}
              </div>
              <div className="output-actions">
                <button
                  className={`btn-icon ${copied ? 'copied' : ''}`}
                  onClick={handleCopy}
                  id="copy-btn"
                  title="Copy prompt"
                >
                  {copied ? '✅ Copied!' : '📋 Copy'}
                </button>
                <button
                  className="btn-icon btn-icon-reset"
                  onClick={handleReset}
                  id="reset-btn"
                  title="Reset"
                >
                  🔄 Reset
                </button>
              </div>
            </div>

            {isGenerating ? (
              <div className="output-loading">
                <div className="loading-dots">
                  <span /><span /><span />
                </div>
                <p>Crafting your structured prompt…</p>
              </div>
            ) : (
              <pre className="output-text">{improved}</pre>
            )}
          </div>

          <p className="output-note">
            💡 <strong>Pro tip:</strong> You can paste this improved prompt directly into ChatGPT,
            Gemini, or Claude for much better results!
          </p>
        </section>
      )}

      {/* ─────────────────────────────
           SECTION 4: TIPS
         ───────────────────────────── */}
      <section className="tips-section" id="tips-section">
        <div className="section-header">
          <h2 className="section-title">Prompt Engineering Tips</h2>
          <p className="section-subtitle">
            Master these five principles and you'll get dramatically better AI responses.
          </p>
        </div>

        <div className="tips-grid">
          {tips.map((tip, i) => (
            <div className="tip-card" key={i} id={`tip-${i + 1}`}>
              <div className="tip-icon">{tip.icon}</div>
              <h3 className="tip-title">{tip.title}</h3>
              <p className="tip-desc">{tip.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────
           SECTION 5: ABOUT
         ───────────────────────────── */}
      <section className="about-section" id="about-section">
        <div className="about-card">
          <div className="about-icon">🤖</div>
          <h2 className="about-title">About This Project</h2>
          <p className="about-desc">
            <strong>AI Prompt Helper</strong> is a beginner-friendly tool designed to help people
            learn the art of <em>prompt engineering</em> — the skill of communicating effectively
            with AI models like ChatGPT, Gemini, and Claude.
          </p>
          <p className="about-desc">
            Instead of relying on a real AI API, this app uses <strong>rule-based templates</strong>{' '}
            tailored to 5 categories (Study, Coding, Business, Design, General). This makes it
            lightweight, fast, private, and completely free — no sign-up, no API key, no cost.
          </p>
          <p className="about-desc">
            The goal is simple: see a weak prompt transform into a structured, role-based,
            constraint-aware prompt and understand <em>why</em> the improved version works better.
          </p>
          <div className="about-meta">
            <div className="about-meta-item">
              <span className="meta-label">Built by</span>
              <span className="meta-value">Shreya Ningaiah</span>
            </div>
            <div className="about-meta-item">
              <span className="meta-label">Tech Stack</span>
              <span className="meta-value">React + Vite + CSS</span>
            </div>
            <div className="about-meta-item">
              <span className="meta-label">Purpose</span>
              <span className="meta-value">Hackathon / Learning Project</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="footer">
        <p>
          Built with ❤️ by <strong>Shreya Ningaiah</strong> · AI Prompt Helper · {new Date().getFullYear()}
        </p>
        <p className="footer-sub">A prompt engineering practice tool for AI beginners</p>
      </footer>
    </div>
  )
}
