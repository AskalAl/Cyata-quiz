type Props = {
  remainingMs: number
  totalMs: number
}

export default function TimerBar({ remainingMs, totalMs }: Props) {
  const clamped = Math.max(0, Math.min(remainingMs, totalMs))
  const pct = totalMs > 0 ? (clamped / totalMs) * 100 : 0
  return (
    <div className="timer" aria-hidden>
      <div className="timer-track"></div>
      <div className="timer-fill" style={{ width: `${pct}%` }}></div>
    </div>
  )
}


