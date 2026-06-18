import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/globals.css'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
// import { ThemeProvider } from './context/ThemeContext'
import { ElectionProvider } from './context/ElectionContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* <ThemeProvider> */}
        <AuthProvider>
          <ElectionProvider>
            <App />
          </ElectionProvider>
        </AuthProvider>
      {/* </ThemeProvider> */}
    </BrowserRouter>
  </React.StrictMode>,
)
