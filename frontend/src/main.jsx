import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import CheckAuth from './components/check-auth.jsx'
import Tickets from '../../backend/models/tickets.js'
import TicketDetails from '../../backend/models/tickets.js'
import AdminPanel from './pages/admin.jsx'
import SignUp from './pages/signup.jsx'
import Login from './pages/login.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route 
          path="/" 
          element={<CheckAuth protected={true}><Tickets /></CheckAuth>} 
        />
        <Route 
          path="/tickets/:id" 
          element={<CheckAuth protected={true}><TicketDetails /></CheckAuth>} 
        />
        <Route 
          path="/login" 
          element={<CheckAuth protected={false}><Login /></CheckAuth>} 
        />
        <Route 
          path="/signup" 
          element={<CheckAuth protected={false}><SignUp /></CheckAuth>} 
        />
        <Route 
          path="/admin" 
          element={<CheckAuth protected={true}><AdminPanel /></CheckAuth>} 
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
