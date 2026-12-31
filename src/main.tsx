import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, BookOpen, ChevronDown, ClipboardList, Compass, Search, Sparkles } from 'lucide-react'
import './styles.css'
import './assessment.css'

type Lesson = { title: string; file: string }
type Module = { id: string; title: string; subtitle: string; color: string; tint: string; lessons: Lesson[]; assessment: Lesson }

const modules: Module[] = [
  {
    id: '01', title: 'Foundations of ABA', subtitle: 'The science, the language, the work', color: '#417765', tint: '#e8f0eb',
    lessons: [
      { title: 'What is ABA?', file: 'public/modules/03Traning_Content/Module 1/Module1_Lesson1_WhatIsABA.txt' },
      { title: 'Understanding behavior', file: 'public/modules/03Traning_Content/Module 1/Module1_Lesson2_Understanding Behavior.txt' },
      { title: 'Why ABA is used', file: 'public/modules/03Traning_Content/Module 1/Module1_Lesson3_Why ABA Is Used.txt' },
      { title: 'Participating in ABA services', file: 'public/modules/03Traning_Content/Module 1/Module1_Lesson4_How a BT_RBT Participates in ABA Services..txt' },
    ],
    assessment: { title: 'Module 1 knowledge check', file: 'public/modules/04Assessments/Module 1 Knowledge Check.txt' },
  },
  {
    id: '02', title: 'The BT / RBT Role', subtitle: 'Responsibility, collaboration, ethics', color: '#b17850', tint: '#f5ece4',
    lessons: [
      { title: 'Understanding roles', file: 'public/modules/03Traning_Content/Module 2/Module2_Lesson1_Understanding_Roles.txt' },
      { title: 'Day-to-day responsibilities', file: 'public/modules/03Traning_Content/Module 2/Module2_Lesson2_Day_to_Day responsibilities.txt' },
      { title: 'Treatment plans & supervision', file: 'public/modules/03Traning_Content/Module 2/Module2_Lesson3_Treatment_Plans_Supervision.txt' },
      { title: 'Communication & documentation', file: 'public/modules/03Traning_Content/Module 2/Module2_Lesson4_Communication_Documentation.txt' },
      { title: 'Ethics & professional boundaries', file: 'public/modules/03Traning_Content/Module 2/Module2_Lesson5_Ethics_and_Professional_Boundaries.txt' },
    ],
    assessment: { title: 'Understanding the BT / RBT role', file: 'public/modules/04Assessments/Module2_Assesment_Understanding_the_BT_RBT_Role.txt' },
  },
  {
    id: '03', title: 'Data & Measurement', subtitle: 'Observe clearly. Record consistently.', color: '#57799a', tint: '#e9eef4',
    lessons: [
      { title: 'Introduction to data collection', file: 'public/modules/03Traning_Content/Module 3/Module3_Lesson1_Intro_To_DataCollection.txt' },
      { title: 'Identifying & defining behavior', file: 'public/modules/03Traning_Content/Module 3/Module3_Lesson2_Identifing_and_Defining_Behavior.txt' },
      { title: 'Common methods of data collection', file: 'public/modules/03Traning_Content/Module 3/module3_lesson3_Common_Methods_Of_DataColections.txt' },
      { title: 'Recording & maintaining data', file: 'public/modules/03Traning_Content/Module 3/Module3_lesson4_Recording_and_Maintaining_Data.txt' },
      { title: 'Understanding & interpreting data', file: 'public/modules/03Traning_Content/Module 3/Module3_Lesson5_Understanding_Interpreting_Data.txt' },
      { title: 'Introduction to graphing behavior data', file: 'public/modules/03Traning_Content/Module 3/Module3_Lesson6_Introduction_To_Graphing_BehaviorData.rtfd/TXT.txt' },
    ],
    assessment: { title: 'Data collection & measurement', file: 'public/modules/04Assessments/Module3_DataCollection_and_Measurement_Assessments.txt' },
  },
  {
    id: '04', title: 'Skill Acquisition', subtitle: 'Build skills with care and intention', color: '#9a6686', tint: '#f2eaf0',
    lessons: [
      { title: 'Introduction to skill acquisition', file: 'public/modules/03Traning_Content/Module4/Module4_Lesson1_Introduction_to_SkillAcquistion.txt' },
      { title: 'Following skill acquisition plans', file: 'public/modules/03Traning_Content/Module4/Module4_Lesson2_Understanding_and_Following_SkillAcquisition.txt' },
      { title: 'Prompting & prompt fading', file: 'public/modules/03Traning_Content/Module4/Modle4_Lesson3_Introcuction_to_Prompting_and_PromptFading.txt' },
      { title: 'Understanding reinforcement', file: 'public/modules/03Traning_Content/Module4/Module4_Lesson4_Understanding_Reinforcement.txt' },
      { title: 'Implementing teaching procedures', file: 'public/modules/03Traning_Content/Module4/Module4_Lesson5_Implement_teaching_Procedures.txt' },
      { title: 'Following behavior intervention & support plans', file: 'public/modules/03Traning_Content/Module4/Module4_Lesson6_Following_BI_SP.txt' },
    ],
    assessment: { title: 'Implementing skill acquisition plans', file: 'public/modules/04Assessments/Module4_Implementing_Skill_Acquistion_Behavior_Plans.txt' },
  },
]

function TextDisclosure({ item, index, kind }: { item: Lesson; index: number; kind: 'lesson' | 'assessment' }) {
  const [open, setOpen] = useState(false)
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  async function toggle() {
    if (!open && !content) {
      try {
        const encodedPath = item.file.split('/').map(segment => encodeURIComponent(segment)).join('/')
        const response = await fetch(`/${encodedPath}`)
        if (!response.ok) throw new Error('This text file could not be loaded.')
        setContent(await response.text())

        if (item.file.toLowerCase().includes('.rtfd/')) {
          const folderPath = item.file.slice(0, item.file.lastIndexOf('/'))
          const encodedFolder = folderPath.split('/').map(segment => encodeURIComponent(segment)).join('/')
          setImageUrl(`/${encodedFolder}/Pasted%20Graphic.png`)
        }
      } catch { setError('Could not load this file. Check that the portfolio folders are available to the app.') }
    }
    setOpen(!open)
  }
  return <div className={`disclosure ${open ? 'is-open' : ''}`}>
    <button className="disclosure-trigger" onClick={toggle} aria-expanded={open}>
      <span className="disclosure-index">{kind === 'lesson' ? String(index + 1).padStart(2, '0') : <ClipboardList size={15} />}</span>
      <span className="disclosure-title">{item.title}</span>
      {open ? <ChevronDown size={17} className="chevron" /> : <ArrowRight size={16} className="chevron" />}
    </button>
    {open && <div className="disclosure-content">{error ? <p className="error-text">{error}</p> : content ? <><pre>{content}</pre>{imageUrl && <figure style={{ margin: '20px 0 0', textAlign: 'center' }}><img src={imageUrl} alt="Independent requests across five sessions line graph" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '4px' }} /></figure>}</> : <span className="loading">Opening lesson…</span>}</div>}
  </div>
}

type QuizQuestion = { number: number; prompt: string; options: { letter: string; text: string }[] }
type ParsedAssessment = { questions: QuizQuestion[]; answerKey: Record<number, string> }

function parseAssessment(text: string): ParsedAssessment {
  const questions: QuizQuestion[] = []
  const answerKey: Record<number, string> = {}
  let current: QuizQuestion | null = null
  let inAnswerKey = false
  let pendingNumber: number | null = null

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (/^answer key/i.test(line)) {
      if (current) questions.push(current)
      current = null
      inAnswerKey = true
      continue
    }
    if (inAnswerKey) {
      const inlineAnswer = line.match(/^Question\s*(\d+)\s*[:.]\s*([A-D])\b/i)
      if (inlineAnswer) answerKey[Number(inlineAnswer[1])] = inlineAnswer[2].toUpperCase()
      else if (/^\d+$/.test(line)) pendingNumber = Number(line)
      else if (pendingNumber !== null && /^[A-D]$/i.test(line)) {
        answerKey[pendingNumber] = line.toUpperCase()
        pendingNumber = null
      }
      continue
    }

    const questionStart = line.match(/^Question\s*(\d+)\s*[.:]?\s*(.*)$/i)
    if (questionStart) {
      if (current) questions.push(current)
      current = { number: Number(questionStart[1]), prompt: questionStart[2] ?? '', options: [] }
      continue
    }
    if (!current || !line) continue
    const option = line.match(/^([A-D])[.)]\s*(.+)$/i)
    if (option) current.options.push({ letter: option[1].toUpperCase(), text: option[2] })
    else if (current.options.length === 0) current.prompt += `${current.prompt ? '\n' : ''}${line}`
  }
  if (current) questions.push(current)
  return { questions: questions.filter(question => question.options.length > 1), answerKey }
}

function AssessmentForm({ item }: { item: Lesson }) {
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [incomplete, setIncomplete] = useState(false)

  React.useEffect(() => {
    let cancelled = false
    const encodedPath = item.file.split('/').map(segment => encodeURIComponent(segment)).join('/')
    fetch(`/${encodedPath}`)
      .then(response => {
        if (!response.ok) throw new Error('Assessment file could not be loaded.')
        return response.text()
      })
      .then(text => { if (!cancelled) setContent(text) })
      .catch(() => { if (!cancelled) setError('Could not load this assessment file.') })
    return () => { cancelled = true }
  }, [item.file])

  if (error) return <p className="error-text">{error}</p>
  if (!content) return <span className="loading">Loading assessment…</span>
  const { questions, answerKey } = parseAssessment(content)
  const correctCount = questions.reduce((total, question) => total + (answers[question.number] === answerKey[question.number] ? 1 : 0), 0)

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (questions.some(question => !answers[question.number])) {
      setIncomplete(true)
      return
    }
    setIncomplete(false)
    setSubmitted(true)
  }

  return <div className="quiz">
    <p className="quiz-instructions">Choose one answer for each question, then submit to see your score.</p>
    {submitted && <div className="quiz-result" role="status"><strong>{correctCount} / {questions.length} correct</strong><span>{Math.round((correctCount / questions.length) * 100)}% · Suggested passing score: 80%</span></div>}
    <form onSubmit={submit}>
      {questions.map(question => <fieldset className="quiz-question" key={question.number}>
        <legend><span>Question {question.number}</span>{question.prompt}</legend>
        <div className="quiz-options">{question.options.map(option => {
          const selected = answers[question.number] === option.letter
          const correct = submitted && answerKey[question.number] === option.letter
          const incorrect = submitted && selected && !correct
          return <label className={`quiz-option ${selected ? 'selected' : ''} ${correct ? 'correct' : ''} ${incorrect ? 'incorrect' : ''}`} key={option.letter}>
            <input type="radio" name={`question-${question.number}`} value={option.letter} checked={selected} disabled={submitted} onChange={() => setAnswers({ ...answers, [question.number]: option.letter })} />
            <span className="option-letter">{option.letter}</span><span>{option.text}</span>
            {correct && <span className="answer-label">Correct answer</span>}
            {incorrect && <span className="answer-label">Your answer</span>}
          </label>
        })}</div>
      </fieldset>)}
      {incomplete && <p className="quiz-validation" role="alert">Please answer every question before submitting.</p>}
      <div className="quiz-actions">{!submitted ? <button className="quiz-submit" type="submit">Submit assessment <ArrowRight size={15} /></button> : <button className="quiz-submit" type="button" onClick={() => { setAnswers({}); setSubmitted(false); setIncomplete(false) }}>Retake assessment <ArrowRight size={15} /></button>}</div>
    </form>
  </div>
}

function AssessmentDisclosure({ item }: { item: Lesson }) {
  const [open, setOpen] = useState(false)
  return <div className="assessment-wrap">
    <button className="assessment-trigger" onClick={() => setOpen(!open)} aria-expanded={open}>
      <span className="assessment-heading"><span className="assessment-kicker"><ClipboardList size={14} /> ASSESSMENT</span><span className="assessment-title">{item.title}</span></span>
      <span className="assessment-toggle">{open ? 'Close test' : 'Take test'} {open ? <ChevronDown size={16} /> : <ArrowRight size={16} />}</span>
    </button>
    {open && <div className="assessment-panel"><AssessmentForm key={item.file} item={item} /></div>}
  </div>
}

function App() {
  const [openModule, setOpenModule] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const visibleModules = modules.filter(m => `${m.title} ${m.subtitle}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="site-shell">
    <header className="topbar"><a className="brand" href="#top"><span className="brand-mark"><Compass size={19} strokeWidth={1.7} /></span><span>Fieldnotes<span className="brand-period">.</span></span></a><div className="topbar-note"><span className="status-dot" /> Created by Lakshmi Sirisha</div><a href="#curriculum" className="top-link">Explore curriculum <ArrowDown size={15} /></a></header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={14} /> A practical learning journey. Created by Lakshmi Sirisha</div><h1>Good care starts<br />with <em>good learning.</em></h1><p className="hero-description">A clear, thoughtful path into the work of an RBT. Explore the lessons, learn at your own pace, and put each idea into practice.</p><a className="start-button" href="#curriculum">Begin with the basics <ArrowRight size={17} /></a><div className="hero-footnote"><span className="tiny-stack"><span>01</span><span>02</span><span>03</span></span><span>Four modules · bite-sized lessons</span></div></div>
        <div className="hero-art" aria-label="Illustration of a plant growing from an open book"><div className="art-sun" /><div className="art-label">LEARN<br />WITH CARE</div><div className="art-book"><div className="book-spine" /><div className="book-page page-left" /><div className="book-page page-right" /></div><div className="stem stem-main" /><div className="stem stem-left" /><div className="stem stem-right" /><div className="leaf leaf-a" /><div className="leaf leaf-b" /><div className="leaf leaf-c" /><div className="leaf leaf-d" /><div className="art-caption">Small steps make<br />strong foundations.</div></div>
      </section>
      <section className="curriculum" id="curriculum"><div className="section-heading"><div><div className="eyebrow section-eyebrow">THE CURRICULUM <span className="eyebrow-line" /></div><h2>Take it one module<br className="mobile-break" /> at a time.</h2></div><div className="section-aside"><p>Each module pairs focused lessons with a knowledge check, so you can learn, reflect, and keep moving forward.</p><label className="search-box"><Search size={16} /><input aria-label="Search modules" placeholder="Find a module" value={query} onChange={e => setQuery(e.target.value)} /></label></div></div>
        <div className="module-list">{visibleModules.map(module => { const expanded = openModule === module.id; return <article className={`module-card ${expanded ? 'expanded' : ''}`} key={module.id} style={{ '--accent': module.color, '--tint': module.tint } as React.CSSProperties}><button className="module-trigger" onClick={() => setOpenModule(expanded ? null : module.id)} aria-expanded={expanded}><span className="module-number">{module.id}</span><span className="module-main"><span className="module-title">{module.title}</span><span className="module-subtitle">{module.subtitle}</span></span><span className="module-meta"><BookOpen size={15} /> {module.lessons.length} lessons <span className="meta-divider">·</span> 1 check</span><span className="module-action">{expanded ? <ChevronDown size={19} /> : <ArrowRight size={19} />}</span></button>{expanded && <div className="module-body"><div className="lesson-heading"><span>IN THIS MODULE</span><span>{String(module.lessons.length).padStart(2, '0')} LESSONS</span></div>{module.lessons.map((lesson, i) => <TextDisclosure key={lesson.file} item={lesson} index={i} kind="lesson" />)}<AssessmentDisclosure item={module.assessment} /></div>}</article> })}</div>
        {visibleModules.length === 0 && <div className="empty-state">No modules match “{query}”. Try another search.</div>}
      </section>
      <section className="closing-note"><span className="closing-icon"><Sparkles size={17} /></span><p>Good learning is built one thoughtful step at a time.</p><span className="closing-line" /></section>
    </main>
    <footer><a className="brand footer-brand" href="#top"><span className="brand-mark"><Compass size={16} strokeWidth={1.7} /></span><span>fieldnotes<span className="brand-period">.</span></span></a><span>RBT training portfolio</span><a href="#top" className="back-top">Back to top ↑</a></footer>
  </div>
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
