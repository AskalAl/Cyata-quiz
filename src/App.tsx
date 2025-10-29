import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import VideoBackground from './components/VideoBackground'
import HeaderLogo from './components/HeaderLogo'
import StartScreen from './components/StartScreen'
import QuizScreen from './components/QuizScreen'
import EndScreen from './components/EndScreen'
import { questions } from './data/questions'

type Phase = 'start' | 'quiz' | 'end'

const TOTAL_TIME_MS = 15000
const FEEDBACK_DELAY_MS = 1500

export default function App() {
  const [phase, setPhase] = useState<Phase>('start')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [timerRemainingMs, setTimerRemainingMs] = useState(TOTAL_TIME_MS)

  const rafRef = useRef<number | null>(null)

  const resetForNextQuestion = useCallback(() => {
    setShowFeedback(false)
    setSelectedAnswerIndex(null)
    setIsCorrect(null)
    setTimerRemainingMs(TOTAL_TIME_MS)
  }, [])

  const advance = useCallback(() => {
    if (currentQuestionIndex + 1 >= questions.length) {
      setPhase('end')
      return
    }
    setCurrentQuestionIndex(i => i + 1)
    resetForNextQuestion()
  }, [currentQuestionIndex, resetForNextQuestion])

  const handleAnswer = useCallback((selectedIdx: number, correct: boolean) => {
    if (showFeedback || phase !== 'quiz') return
    setSelectedAnswerIndex(selectedIdx)
    setIsCorrect(correct)
    setShowFeedback(true)
    if (correct) setScore(s => s + 1)
    window.setTimeout(advance, FEEDBACK_DELAY_MS)
  }, [advance, phase, showFeedback])

  const handleTimeout = useCallback(() => {
    if (showFeedback || phase !== 'quiz') return
    setSelectedAnswerIndex(null)
    setIsCorrect(false)
    setShowFeedback(true)
    window.setTimeout(advance, FEEDBACK_DELAY_MS)
  }, [advance, phase, showFeedback])

  // Timer loop
  useEffect(() => {
    if (phase !== 'quiz' || showFeedback) return
    let last = performance.now()
    const tick = (now: number) => {
      const delta = now - last
      last = now
      setTimerRemainingMs(prev => {
        const next = prev - delta
        if (next <= 0) {
          // Stop loop immediately and trigger timeout feedback once
          if (rafRef.current) cancelAnimationFrame(rafRef.current)
          rafRef.current = null
          // Defer to ensure state updates settle
          queueMicrotask(handleTimeout)
          return 0
        }
        return next
      })
      if (rafRef.current !== null) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [phase, showFeedback, handleTimeout])

  const startQuiz = useCallback(() => {
    setPhase('quiz')
    setCurrentQuestionIndex(0)
    setScore(0)
    setShowFeedback(false)
    setSelectedAnswerIndex(null)
    setIsCorrect(null)
    setTimerRemainingMs(TOTAL_TIME_MS)
  }, [])

  const restart = useCallback(() => {
    setPhase('start')
    setCurrentQuestionIndex(0)
    setScore(0)
    setShowFeedback(false)
    setSelectedAnswerIndex(null)
    setIsCorrect(null)
    setTimerRemainingMs(TOTAL_TIME_MS)
  }, [])

  return (
    <div className="app-root">
      <VideoBackground />
      <HeaderLogo />
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'start' && (
          <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <StartScreen onStart={startQuiz} />
          </motion.div>
        )}
        {phase === 'quiz' && (
          <motion.div key="quiz" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }}>
            <QuizScreen
              question={questions[currentQuestionIndex]}
              questionIndex={currentQuestionIndex}
              totalQuestions={questions.length}
              onAnswer={handleAnswer}
              showFeedback={showFeedback}
              selectedAnswerIndex={selectedAnswerIndex}
              isCorrect={isCorrect}
              timerRemainingMs={timerRemainingMs}
              totalTimeMs={TOTAL_TIME_MS}
            />
          </motion.div>
        )}
        {phase === 'end' && (
          <motion.div key="end" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.3 }}>
            <EndScreen score={score} total={questions.length} onRestart={restart} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}


