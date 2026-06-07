import Index from './pages/Index'
import LoadingScreen from './components/LoadingScreen'
import { DevelopmentModalProvider } from './context/DevelopmentModalContext'

export default function App() {
  return (
    <DevelopmentModalProvider>
      <LoadingScreen />
      <Index />
    </DevelopmentModalProvider>
  )
}
