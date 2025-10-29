import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Question } from '../data/questions'
import AnswerButton, { AnswerButtonState } from './AnswerButton'
import TimerBar from './TimerBar'

type Props = {
  question: Question
  questionIndex: number
  totalQuestions: number
  onAnswer: (selectedIndex: number, isCorrect: boolean) => void
  showFeedback: boolean
  selectedAnswerIndex: number | null
  isCorrect: boolean | null
  timerRemainingMs: number
  totalTimeMs: number
}

export default function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  onAnswer,
  showFeedback,
  selectedAnswerIndex,
  isCorrect,
  timerRemainingMs,
  totalTimeMs,
}: Props) {
  const answerStates: AnswerButtonState[] = useMemo(() => {
    if (!showFeedback) return new Array(question.answers.length).fill('default')

    // Timeout case: no selection; highlight correct only
    if (selectedAnswerIndex === null) {
      return question.answers.map(a => (a.correct ? 'correct-reveal' : 'default')) as AnswerButtonState[]
    }

    const selectedIsCorrect = question.answers[selectedAnswerIndex]?.correct === true
    return question.answers.map((a, i) => {
      if (i === selectedAnswerIndex) {
        return selectedIsCorrect ? 'correct' : 'wrong'
      }
      if (!selectedIsCorrect && a.correct) return 'correct-reveal'
      return 'default'
    }) as AnswerButtonState[]
  }, [question.answers, showFeedback, selectedAnswerIndex])

  return (
    <>
      <div className="content-wrap content-under-logo" style={{ paddingBottom: 28 }}>
        <div className="header-spacer" />
        <div className="stage" style={{ alignItems: 'stretch' }}>
        <div className="quiz-header">
          <div>Question {questionIndex + 1} / {totalQuestions}</div>
          <div style={{ color: '#d8d8d8' }}>{Math.ceil(timerRemainingMs / 1000)}s</div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={questionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <div className="quiz-prompt">{question.prompt}</div>

            <div className="answers" role="group" aria-label="Answers">
              {question.answers.map((a, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: i * 0.04 }}>
                  <AnswerButton
                    text={a.text}
                    state={answerStates[i]}
                    disabled={showFeedback}
                    onClick={() => {
                      if (showFeedback) return
                      onAnswer(i, a.correct)
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        </div>
      </div>

      <TimerBar remainingMs={timerRemainingMs} totalMs={totalTimeMs} />
    </>
  )
}


