import { useCinemaStore } from '../store/useCinemaStore'
import { Ticket, CalendarDays, MapPin, UserRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useMoney } from '../currency'
export default function Profile() {
 const {user,bookings}=useCinemaStore(),{t}=useTranslation(),money=useMoney()
 const mine=bookings.filter(b=>!b.userEmail||b.userEmail===user?.email)
 return <div className="page section-page"><div className="profile-header"><div className="avatar"><UserRound size={34}/></div><div><span className="eyebrow">CINEVERSE MEMBER</span><h1>{user?.name||'Movie lover'}</h1><p className="muted">{user?.email}</p></div><span className="demo-pill">LOCAL PROFILE</span></div><div className="section-heading"><div><span className="eyebrow">YOUR CINEMA JOURNEY</span><h2>{t('myBookings')}</h2><p className="muted">{t('upcoming')}</p></div><span className="booking-count">{mine.length} tickets</span></div>{mine.length===0?<div className="empty-state"><Ticket size={34}/><h3>{t('noBookings')}</h3><p>{t('empty')}</p><a className="btn btn-primary" href="/movies">Explore movies</a></div>:<div className="booking-list">{mine.map(b=><article className="booking-ticket" key={b.id}><div className="ticket-icon"><Ticket/></div><div className="ticket-main"><span className="eyebrow">{b.id}</span><h3>{b.movieTitle}</h3><p>{b.hallName} · {b.time} · Seats {b.seats.map(x=>`A${x}`).join(', ')}</p></div><div className="ticket-price"><strong>{money(b.price)}</strong><span><CalendarDays size={13}/> {new Date(b.createdAt).toLocaleDateString()}</span></div></article>)}</div>}</div>
}
