import { useState } from 'react'
import { HashRouter, Link, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'

const QUESTIONS = [
  { q: 'React is developed by?', a: 'Meta', options: ['Meta', 'Google', 'Amazon'] },
  { q: 'Hook for state?', a: 'useState', options: ['useRef', 'useState', 'useMemo'] },
  { q: 'Default Vite port?', a: '5173', options: ['3000', '8080', '5173'] },
  { q: 'Props are?', a: 'Read-only', options: ['Mutable', 'Read-only', 'Global'] },
  { q: 'JSX stands for?', a: 'JavaScript XML', options: ['Java Syntax Extension', 'JavaScript XML', 'JSON XML'] }
]

function QuestionPage({ answers, onSelect, score }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const index = Number(id) - 1

  if (!Number.isInteger(index) || index < 0 || index >= QUESTIONS.length) {
    return <Navigate to="/q/1" replace />
  }

  const question = QUESTIONS[index]

  return (
    <div className="card">
      <h3>Q{index + 1}: {question.q}</h3>
      {question.options.map((o) => <div key={o}><label><input type="radio" checked={answers[index] === o} onChange={() => onSelect(index, o)} /> {o}</label></div>)}
      <div className="row" style={{ marginTop: 10 }}>
        <button disabled={index === 0} onClick={() => navigate(`/q/${index}`)}>Prev</button>
        <button onClick={() => navigate(index === QUESTIONS.length - 1 ? '/result' : `/q/${index + 2}`)}>{index === QUESTIONS.length - 1 ? 'Finish' : 'Next'}</button>
      </div>
      <p>Live score: {score} / {QUESTIONS.length}</p>
    </div>
  )
}

function ResultPage({ score }) {
  return <div className="card"><h3>Final Score: {score} / {QUESTIONS.length}</h3><Link to="/q/1">Retry Quiz</Link></div>
}

export default function App() {
  const [answers, setAnswers] = useState({})

  // Store selected answer by question index.
  const select = (index, choice) => setAnswers((a) => ({ ...a, [index]: choice }))
  const score = QUESTIONS.reduce((s, q, i) => s + (answers[i] === q.a ? 1 : 0), 0)

  return (
    <HashRouter>
      <div className="container">
        <h1>Quiz Application</h1>
        <nav><Link to="/q/1">Start Quiz</Link> <Link to="/result">Result</Link></nav>
        <Routes>
          <Route path="/" element={<Navigate to="/q/1" replace />} />
          <Route path="/q/:id" element={<QuestionPage answers={answers} onSelect={select} score={score} />} />
          <Route path="/result" element={<ResultPage score={score} />} />
        </Routes>
      </div>
    </HashRouter>
  )
}
