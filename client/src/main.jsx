import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toaster 
      position="top-right" 
      toastOptions={{
        duration: 3000,
        style: { background: 'var(--card-bg)', color: 'var(--text-primary)', border: '1px solid var(--border)', fontSize: 13 },
        success: { iconTheme: { primary: 'var(--success)', secondary: '#fff' } },
        error: { iconTheme: { primary: 'var(--danger)', secondary: '#fff' } },
      }}
    />
    <App />
  </StrictMode>,
)
