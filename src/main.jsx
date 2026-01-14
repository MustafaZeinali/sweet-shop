import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import router from './RouteConfig.jsx'
import './index.css'
import ContextProvider from './ContextConfig.jsx'
import { RouterProvider } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContextProvider>
      <RouterProvider router={router}/>
    </ContextProvider>
  </StrictMode>,
)
