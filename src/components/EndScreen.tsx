import { motion } from 'framer-motion'

type Props = {
  score: number
  total: number
  onRestart: () => void
}

function getBand(score: number) {
  if (score <= 4) return 'Your Stage: Awareness - still thinking in user-centric models.'
  if (score <= 7) return 'Your Stage:Transitioning - recognizing agentic complexity.'
  return 'Your Stage:Agentic Mindset - ready to govern the next generation.'
}

export default function EndScreen({ score, total, onRestart }: Props) {
  const band = getBand(score)
  return (
    <div>
      <div className="content-wrap content-under-logo">
        <div className="header-spacer" />
        <div className="stage">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="vstack"
            style={{ textAlign: 'center' }}
          >
          <div className="title">Score: {score} / {total}</div>
          <div className="subtitle" style={{ marginTop: 8 }}>{band}</div>

          <div className="pitch" style={{ marginTop: 22, maxWidth: 1000, whiteSpace: 'pre-line' }}>
            {`Cyata is the Control Plane for Agentic Identity.\n\nIt gives unified visibility across AI agents, enforces policy in runtime, and maintains trust by governing every agent as an identity.`}
          </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        className="btn-base restart-button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onRestart}
      >
        Restart
      </motion.button>
    </div>
  )
}


