import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import CaloriesContext from './context/CaloriesContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CaloriesContext>
    <App />
    </CaloriesContext>
  </StrictMode>,
)
