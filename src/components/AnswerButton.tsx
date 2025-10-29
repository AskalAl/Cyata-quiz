import { memo } from 'react'

export type AnswerButtonState = 'default' | 'correct' | 'wrong' | 'correct-reveal'

type Props = {
  text: string
  state: AnswerButtonState
  disabled?: boolean
  onClick?: () => void
}

function AnswerButtonImpl({ text, state, disabled, onClick }: Props) {
  const classes = [
    'btn-base',
    'answer',
    state === 'correct' ? 'answer--correct' : '',
    state === 'wrong' ? 'answer--wrong' : '',
    state === 'correct-reveal' ? 'answer--reveal' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const label = state === 'correct' ? 'Correct' : state === 'correct-reveal' ? 'Correct answer' : ''

  return (
    <button className={classes} disabled={disabled} onClick={onClick} aria-disabled={disabled}>
      <span>{text}</span>
      {label ? <span className="answer-label">{label}</span> : null}
    </button>
  )
}

const AnswerButton = memo(AnswerButtonImpl)
export default AnswerButton


