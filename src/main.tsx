import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import UseQueryProvider from './Provider/UseQueryProvider.tsx'
import './i18n';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UseQueryProvider>
      <App />
    </UseQueryProvider>
  </StrictMode>,
)
