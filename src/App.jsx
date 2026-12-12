import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import Cinemas from './pages/Cinemas'
import Booking from './pages/Booking'
import Payment from './pages/Payment'
import Success from './pages/Success'
import Profile from './pages/Profile'
import About from './pages/About'
import Auth from './pages/Auth'
import { useCinemaStore } from './store/useCinemaStore'
import { useEffect } from 'react'

function Protected({children}) { return <ProtectedRoute>{children}</ProtectedRoute> }
export default function App() {
 const theme=useCinemaStore(s=>s.theme)
 useEffect(()=>{document.documentElement.dataset.theme=theme},[theme])
 return <Routes>
  <Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth register/>}/>
  <Route path="/" element={<Layout><Home/></Layout>}/>
  <Route path="/movies" element={<Layout><Movies/></Layout>}/>
  <Route path="/movie/:id" element={<Layout><MovieDetails/></Layout>}/>
  <Route path="/cinemas" element={<Layout><Cinemas/></Layout>}/>
  <Route path="/about" element={<Layout><About/></Layout>}/>
  <Route path="/booking/:id" element={<Layout><Protected><Booking/></Protected></Layout>}/>
  <Route path="/payment" element={<Layout><Protected><Payment/></Protected></Layout>}/>
  <Route path="/success/:id" element={<Layout><Protected><Success/></Protected></Layout>}/>
  <Route path="/profile" element={<Layout><Protected><Profile/></Protected></Layout>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>
}
