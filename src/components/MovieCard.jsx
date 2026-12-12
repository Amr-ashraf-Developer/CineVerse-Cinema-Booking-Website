import { Link } from 'react-router-dom'
import { Star, Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
export default function MovieCard({ movie }) {
 const { t } = useTranslation()
 return <article className="movie-card">
  <Link to={`/movie/${movie.id}`} className="poster-wrap">
   <div className="poster-fallback"><span>CINEVERSE</span><strong>{movie.title}</strong><small>{movie.year}</small></div>
   <img src={movie.poster} alt={movie.title} loading="lazy" onError={e=>{e.currentTarget.style.display='none'}}/>
   <span className="rating">{movie.rating === 'Coming soon' ? 'COMING SOON' : <><Star size={13} fill="currentColor"/>{movie.rating}</>}</span>
   <span className="poster-cta">{t('bookNow')}</span>
  </Link>
  <div className="movie-info"><h3>{movie.title}</h3><p>{movie.genre}</p><div className="movie-meta"><span>{movie.release || movie.year}</span><span>{movie.status}</span></div></div>
 </article>
}
