import { Link } from 'react-router-dom'
import { ArrowUpRight, Play, Sparkles, ShieldCheck, Armchair } from 'lucide-react'
import { movies } from '../data'
import MovieCard from '../components/MovieCard'
import { useTranslation } from 'react-i18next'
export default function Home() {
 const { t } = useTranslation()
 return <div className="page">
  <section className="hero">
   <div className="hero-content"><span className="eyebrow">
    <Sparkles size={14}/>{t('heroEyebrow')}</span><h1>{t('heroTitle')}</h1>
    <p>{t('heroText')}</p><div className="hero-buttons">
        <Link className="btn btn-primary" to="/movies">{t('explore')} 
        <ArrowUpRight size={18}/></Link><Link className="btn btn-ghost" 
        to="/cinemas"><Play size={16}/> {t('cinemas')}</Link>
        </div>
    <div className="hero-stats">
        <div>
            <strong>5</strong><span>{t('halls')}</span>
            </div>
            <div><strong>3D</strong><span>Experience</span>
            </div><div><strong>4K</strong><span>Projection</span>
            </div>
            </div>
   </div>
   <div className="hero-art">
    <div className="hero-glow"/>
    <img src="/images/avengers-doomsday.jpg" alt="avengers-doomsday"/>
    <div className="floating-card"><span className="live-dot"/> NOW SHOWING <strong>THE BIG SCREEN EXPERIENCE</strong>
    </div>
    </div>
  </section>
  <section className="feature-strip"><div>
    <Armchair/>
    <span>
        <b>Pick your perfect seat</b>
        <small>Choose from a detailed 3D hall</small>
        </span>
        </div>
        <div><ShieldCheck/>
        <span>
            <b>Easy demo checkout</b>
            <small>Safe simulated card payment</small>
            </span>
            </div>
            <div><Sparkles/><span>
                <b>Your tickets, one place</b>
                <small>Bookings saved in your profile</small>
                </span>
                </div>
                </section>
  <section className="section">
    <div className="section-heading">
        <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>{t('nowShowing')}</h2>
            </div>
            <Link className="text-link" to="/movies">{t('viewAll')} 
            <ArrowUpRight size={16}/>
            </Link>
            </div>
            <div className="movie-grid">{movies.slice(0,4).map(m=><MovieCard key={m.id} movie={m}/>)}</div>
            </section>
 </div>
}
