import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import {CarritoApp} from './CarritoApp'
import { ThemeProvider } from './Contextos/ThemeProvider'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <React.StrictMode>
      <ThemeProvider>
      <CarritoApp></CarritoApp>
      </ThemeProvider>
    </React.StrictMode>
  </BrowserRouter>
)
