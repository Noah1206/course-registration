import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'

// 미리보기용 빌드(VITE_MEMORY_ROUTER=1)는 주소창을 안 쓰는 MemoryRouter 사용
const Router = import.meta.env.VITE_MEMORY_ROUTER ? MemoryRouter : BrowserRouter
import App from './App'
import { ToastProvider } from './components/Toast'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <ToastProvider>
        <App />
      </ToastProvider>
    </Router>
  </StrictMode>,
)
