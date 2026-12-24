import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'

import { ThemeProvider } from './context/ThemeContext'
import { AppProvider } from './context/AppContext'
import { FavoritesProvider } from './context/FavoritesContext'
import { BookingsProvider } from './context/BookingsContext'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || 'pk_test_aW5mb3JtZWQtdGVycmFwaW4tODMuY2xlcmsuYWNjb3VudHMuZGV2JA'
const basename = typeof window !== 'undefined' && window.location.hostname.endsWith('github.io')
  ? '/ONIX-Movie-Ticket-Booking'
  : '/'

createRoot(document.getElementById('root')).render(
  <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
    <BrowserRouter basename={basename}>
      <ThemeProvider>
        <AppProvider>
          <FavoritesProvider>
            <BookingsProvider>
              <App />
            </BookingsProvider>
          </FavoritesProvider>
        </AppProvider>
      </ThemeProvider>
    </BrowserRouter>
  </ClerkProvider>
)
