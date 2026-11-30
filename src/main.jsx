import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// basename = the repo folder on GitHub Pages
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/portfolio-app">
      <App />
    </BrowserRouter>
  </StrictMode>
)