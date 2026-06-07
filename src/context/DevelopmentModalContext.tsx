import { createContext, useContext, useState, type ReactNode } from 'react'
import DevelopmentModal from '../components/DevelopmentModal'

type DevelopmentModalContextValue = {
  openModal: () => void
}

const DevelopmentModalContext = createContext<DevelopmentModalContextValue | null>(null)

export function DevelopmentModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <DevelopmentModalContext.Provider value={{ openModal: () => setIsOpen(true) }}>
      {children}
      <DevelopmentModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </DevelopmentModalContext.Provider>
  )
}

export function useDevelopmentModal() {
  const context = useContext(DevelopmentModalContext)
  if (!context) {
    throw new Error('useDevelopmentModal must be used within DevelopmentModalProvider')
  }
  return context
}
