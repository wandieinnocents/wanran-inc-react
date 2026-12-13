import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import AppRoutes from './routes/AppRoutes'
import Analytics from './components/common/Analytics'

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <Analytics />
        <AppRoutes />
      </MotionConfig>
    </BrowserRouter>
  )
}
