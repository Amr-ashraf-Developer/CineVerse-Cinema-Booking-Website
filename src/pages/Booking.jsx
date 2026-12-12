import { useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { movies, halls } from '../data'
import CinemaScene from '../components/CinemaScene'
import { useCinemaStore } from '../store/useCinemaStore'
import { useMoney } from '../currency'
import { Armchair, ArrowRight, Ticket } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Booking() {
 const {id}=useParams(), [params]=useSearchParams(), movie=movies.find(m=>m.id===Number(id))||movies[0]
 const hall=halls.find(h=>h.id===params.get('hall'))||halls[0], time=params.get('time')||'18:30'
 const [selected,setSelected]=useState([]), navigate=useNavigate(), {t}=useTranslation()
 const seatCount=hall.type==='VIP'?24:hall.type==='Standard'?48:96
 const occupied=useMemo(()=>[4,9,10,17,25,26,33,42,51,57,63,71,78,85],[])
 const user=useCinemaStore(s=>s.user), money=useMoney()
 const toggle=(n)=>{if(occupied.includes(n))return;setSelected(s=>s.includes(n)?s.filter(x=>x!==n):[...s,n])}
 const price=hall.price*selected.length
 const proceed=()=>{if(!selected.length)return;sessionStorage.setItem('cv-pending',JSON.stringify({movieId:movie.id,hallId:hall.id,time,seats:selected,price}));navigate('/payment')}
 return <div className="page section-page"><div className="section-heading"><div><span className="eyebrow">YOUR NIGHT, YOUR SEAT</span><h1>{t('selectSeats')}</h1><p className="muted">{movie.title} · {hall.name} · {time}</p></div><span className="hall-tag">{hall.type}</span></div><div className="booking-layout"><div className="seat-area"><div className="screen-visual"><span>SCREEN</span></div><div className="seat-grid">{Array.from({length:seatCount},(_,i)=>{const n=i+1;return <button key={n} onClick={()=>toggle(n)} className={`seat ${occupied.includes(n)?'occupied':''} ${selected.includes(n)?'selected':''}`} title={`Seat ${n}`}><Armchair size={17}/></button>})}</div><div className="seat-legend"><span><i className="dot available"/> {t('available')}</span><span><i className="dot selected-dot"/> {t('selected')}</span><span><i className="dot occupied-dot"/> {t('occupied')}</span></div><div className="mini-scene"><CinemaScene type={hall.type}/></div></div><aside className="summary-card"><span className="eyebrow">BOOKING SUMMARY</span><h2>{movie.title}</h2><p>{hall.name}</p><div className="summary-line"><span>{t('time')}</span><b>{time}</b></div><div className="summary-line"><span>{t('seats')}</span><b>{selected.length?selected.map(x=>`A${x}`).join(', '):'—'}</b></div><div className="summary-line"><span>Price / seat</span><b>{money(hall.price)}</b></div><div className="summary-total"><span>{t('total')}</span><strong>{money(price)}</strong></div><button disabled={!selected.length} onClick={proceed} className="btn btn-primary full">{t('continue')} <ArrowRight size={17}/></button><small>Choose your seats above to continue.</small></aside></div></div>
}
