import { motion } from 'framer-motion'

type Props = { onStart: () => void }

export default function StartScreen({ onStart }: Props) {
  return (
    <div className="content-wrap content-under-logo">
      <div className="stage stage--center-view">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="vstack"
        >
          <div className="title title--start">Do You Think Agentically?</div>
          <div className="subtitle subtitle--start">10 quick questions on AI agents and control.</div>
          <motion.button
            className="btn-base"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStart}
            style={{ marginTop: 24, padding: '22px 36px', fontSize: 'clamp(24px, 3vw, 30px)' }}
          >
            Start Quiz
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}


