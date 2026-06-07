import { AnimatePresence, motion } from 'framer-motion'

const MESSAGE =
  'Site is undergoing development, the library will be free to the public soon'

type DevelopmentModalProps = {
  isOpen: boolean
  onClose: () => void
}

export default function DevelopmentModal({ isOpen, onClose }: DevelopmentModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 px-6"
          >
            <div className="liquid-glass rounded-2xl p-8 text-center">
              <p className="leading-relaxed text-white">{MESSAGE}</p>
              <button
                type="button"
                onClick={onClose}
                className="liquid-glass mt-6 cursor-pointer rounded-full px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
