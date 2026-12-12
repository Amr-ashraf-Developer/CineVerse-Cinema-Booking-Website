import { Link, useParams } from 'react-router-dom'
import { Check, Ticket, ArrowRight } from 'lucide-react'
import { useCinemaStore } from '../store/useCinemaStore'
import { useMoney } from '../currency'
export default function Success() {
 const {id}=useParams(), booking=useCinemaStore(s=>s.bookings.find(b=>b.id===id)), money=useMoney()
 return <div className="page success-page"><div className="success-icon"><Check size={42}/></div><span className="eyebrow">CINEVERSE TICKET</span><h1>Booking confirmed!</h1><p>Your movie night is officially on. Your ticket is waiting in your profile.</p>{booking&&<div className="ticket-card"><div><span>BOOKING ID</span><strong>{booking.id}</strong></div><div><span>MOVIE</span><strong>{booking.movieTitle}</strong></div><div><span>HALL · SHOWTIME</span><strong>{booking.hallName} · {booking.time}</strong></div><div><span>SEATS</span><strong>{booking.seats.map(x=>`A${x}`).join(', ')}</strong></div><div><span>TOTAL PAID (DEMO)</span><strong>{money(booking.price)}</strong></div></div>}<Link className="btn btn-primary" to="/profile">Go to my profile <ArrowRight size={17}/></Link></div>
}
