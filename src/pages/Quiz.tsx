import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOpenAccount } from '../context/OpenAccountContext'
import {
  QUIZ_QUESTIONS,
  QUESTIONS_PER_PAGE,
  PASS_THRESHOLD,
  type QuizItem,
} from '../data/quizQuestions'
import './Quiz.css'

const CATEGORY_ICON: Record<QuizItem['category'], string> = {
  risk: '⚠️',
  system: '📘',
  margin: '💰',
  other: '📋',
}

const CATEGORY_LABEL: Record<QuizItem['category'], string> = {
  risk: '風險類',
  system: '制度類',
  margin: '保證金',
  other: '其他',
}

export function Quiz() {
  const navigate = useNavigate()
  const { getStep, updateStep } = useOpenAccount()
  const saved = (getStep('step3') as { answers?: Record<number, 'correct' | 'incorrect' | null> })?.answers ?? {}
  const [answers, setAnswers] = useState<Record<number, 'correct' | 'incorrect' | null>>(saved)
  const [showExplanation, setShowExplanation] = useState<number | null>(null)
  const [page, setPage] = useState(0)

  const totalPages = Math.ceil(QUIZ_QUESTIONS.length / QUESTIONS_PER_PAGE)
  const start = page * QUESTIONS_PER_PAGE
  const pageQuestions = QUIZ_QUESTIONS.slice(start, start + QUESTIONS_PER_PAGE)
  const answeredCount = Object.values(answers).filter((v) => v != null).length
  const correctCount = Object.entries(answers).filter(
    ([id, v]) => v === 'correct' && QUIZ_QUESTIONS.find((q) => q.id === Number(id))
  ).length
  const canSubmit = answeredCount === QUIZ_QUESTIONS.length
  const passed = correctCount >= PASS_THRESHOLD

  const handleAnswer = (id: number, choice: 'correct' | 'incorrect') => {
    const q = QUIZ_QUESTIONS.find((x) => x.id === id)!
    const isCorrect = choice === q.correct
    setAnswers((prev) => ({ ...prev, [id]: choice }))
    if (!isCorrect) setShowExplanation(id)
    else setShowExplanation(null)
  }

  const handleNext = () => {
    if (page < totalPages - 1) setPage((p) => p + 1)
    setShowExplanation(null)
  }

  const handlePrev = () => {
    if (page > 0) setPage((p) => p - 1)
    setShowExplanation(null)
  }

  const handleSubmit = () => {
    updateStep('step3', {
      answers,
      passed,
    })
    if (passed) navigate('/open-account/upload')
    else setShowExplanation(-1)
  }

  return (
    <div className="quiz-page">
      <div className="quiz-page__progress">
        <span className="quiz-page__progress-text">
          第 {answeredCount} / {QUIZ_QUESTIONS.length} 題
        </span>
        <div className="quiz-page__progress-bar">
          <div
            className="quiz-page__progress-fill"
            style={{ width: `${(answeredCount / QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="quiz-page__cards">
        {pageQuestions.map((q) => (
          <QuizCard
            key={q.id}
            question={q}
            selected={answers[q.id] ?? null}
            onSelect={(choice) => handleAnswer(q.id, choice)}
            showExplanation={showExplanation === q.id}
            onCloseExplanation={() => setShowExplanation(null)}
          />
        ))}
      </div>

      {showExplanation === -1 && (
        <div className="quiz-page__fail" role="alert">
          <p className="quiz-page__fail-title">未達通過標準</p>
          <p className="quiz-page__fail-desc">
            本測驗需答對至少 {PASS_THRESHOLD} 題（您目前答對 {correctCount} 題）。
            請複習錯誤題目後再繼續。
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowExplanation(null)}
          >
            關閉
          </button>
        </div>
      )}

      <div className="quiz-page__nav">
        <button
          type="button"
          className="btn-secondary"
          onClick={handlePrev}
          disabled={page === 0}
        >
          上一頁
        </button>
        {page < totalPages - 1 ? (
          <button type="button" className="btn-primary" onClick={handleNext}>
            下一頁
          </button>
        ) : (
          <button
            type="button"
            className="btn-primary"
            onClick={handleSubmit}
            disabled={!canSubmit}
          >
            {canSubmit ? '送出測驗' : `請完成全部 ${QUIZ_QUESTIONS.length} 題`}
          </button>
        )}
      </div>
    </div>
  )
}

function QuizCard({
  question,
  selected,
  onSelect,
  showExplanation,
  onCloseExplanation,
}: {
  question: QuizItem
  selected: 'correct' | 'incorrect' | null
  onSelect: (choice: 'correct' | 'incorrect') => void
  showExplanation: boolean
  onCloseExplanation: () => void
}) {
  const isCorrect = selected === question.correct
  const hasAnswered = selected != null

  return (
    <div
      className={`quiz-card quiz-card--${question.category} ${hasAnswered ? (isCorrect ? 'quiz-card--correct' : 'quiz-card--wrong') : ''}`}
    >
      <div className="quiz-card__header">
        <span className="quiz-card__icon" title={CATEGORY_LABEL[question.category]}>
          {CATEGORY_ICON[question.category]}
        </span>
        <span className="quiz-card__category">{CATEGORY_LABEL[question.category]}</span>
      </div>
      <p className="quiz-card__question">{question.question}</p>
      <div className="quiz-card__options">
        <button
          type="button"
          className={`quiz-card__option ${selected === 'correct' ? 'selected' : ''} ${hasAnswered && selected === 'correct' ? (isCorrect ? 'right' : 'wrong') : ''}`}
          onClick={() => onSelect('correct')}
        >
          正確
        </button>
        <button
          type="button"
          className={`quiz-card__option ${selected === 'incorrect' ? 'selected' : ''} ${hasAnswered && selected === 'incorrect' ? (isCorrect ? 'right' : 'wrong') : ''}`}
          onClick={() => onSelect('incorrect')}
        >
          不正確
        </button>
      </div>
      {showExplanation && (
        <div className="quiz-card__explanation" role="alert">
          <p className="quiz-card__explanation-title">正確觀念</p>
          <p className="quiz-card__explanation-text">{question.explanation}</p>
          <button
            type="button"
            className="quiz-card__explanation-close"
            onClick={onCloseExplanation}
          >
            我知道了
          </button>
        </div>
      )}
    </div>
  )
}
