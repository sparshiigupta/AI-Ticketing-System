import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CheckAuth from './components/check-auth.jsx'
import Tickets from './pages/tickets.jsx'
import TicketDetails from './pages/ticket.jsx'
import AdminPanel from './pages/admin.jsx'
import SignUp from './pages/signup.jsx'
import Login from './pages/login.jsx'
import Nav from './components/nav.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Nav/>
      <Routes>
        <Route 
          path="/" 
          element={<CheckAuth protectedRoute={true}><Tickets /></CheckAuth>} 
        />
        <Route 
          path="/tickets/:id" 
          element={<CheckAuth protectedRoute={true}><TicketDetails /></CheckAuth>} 
        />
        <Route 
          path="/login" 
          element={<CheckAuth protectedRoute={false}><Login /></CheckAuth>} 
        />
        <Route 
          path="/signup" 
          element={<CheckAuth protectedRoute={false}><SignUp /></CheckAuth>} 
        />
        <Route 
          path="/admin" 
          element={<CheckAuth protectedRoute={true}><AdminPanel /></CheckAuth>} 
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
