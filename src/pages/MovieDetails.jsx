import { useParams, Link, useNavigate } from 'react-router-dom'
import { movies, halls } from '../data'
import { Star, Clock, CalendarDays, ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { useCinemaStore } from '../store/useCinemaStore'
import { useMoney } from '../currency'
export default function MovieDetails() {
 const {id}=useParams(), movie=movies.find(m=>m.id===Number(id)), navigate=useNavigate()
 const [hall,setHall]=useState(halls[0].id), [time,setTime]=useState('18:30')
 const user=useCinemaStore(s=>s.user), money=useMoney()
 if(!movie) return <div className="page"><h2>Movie not found</h2><Link to="/movies">Back to movies</Link></div>
 return <div className="page detail-page"><Link to="/movies" className="back-link"><ArrowLeft size={16}/> Back to movies</Link><div className="detail-layout"><div className="detail-poster-wrap"><div className="poster-fallback detail-fallback"><span>CINEVERSE</span><strong>{movie.title}</strong><small>{movie.year}</small></div><img className="detail-poster" src={movie.poster} alt={movie.title} onError={e=>{e.currentTarget.style.display="none"}}/></div><div className="detail-copy"><span className="eyebrow">CINEVERSE EXCLUSIVE</span><h1>{movie.title}</h1><div className="detail-meta"><span><Star size={15} fill="currentColor"/> {['Coming soon','New'].includes(movie.rating) ? movie.rating : `${movie.rating}/10`}</span><span>{movie.release || movie.year}</span><span><Clock size={15}/>{movie.duration}</span></div><p>{movie.description}</p><div className="booking-panel"><h3>Choose your experience</h3><label>Hall<select value={hall} onChange={e=>setHall(e.target.value)}>{halls.map(h=><option value={h.id} key={h.id}>{h.name} · {money(h.price)}</option>)}</select></label><label>Showtime<select value={time} onChange={e=>setTime(e.target.value)}>{['14:00','16:30','18:30','21:00','23:15'].map(x=><option key={x}>{x}</option>)}</select></label><button className="btn btn-primary full" onClick={()=>navigate(user?`/booking/${movie.id}?hall=${hall}&time=${time}`:'/login')}>Choose seats <ArrowLeft size={17}/></button></div></div></div></div>
}
