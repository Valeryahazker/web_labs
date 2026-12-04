import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Знаходимо <div id="root"> в index.html і монтуємо в нього застосунок.
// index.css підключає Tailwind, Vite додає ці стилі на сторінку
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
