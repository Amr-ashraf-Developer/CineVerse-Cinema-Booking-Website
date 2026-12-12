import { movies } from '../data'
import MovieCard from '../components/MovieCard'
import { useState } from 'react'
export default function Movies() {
 const [query,setQuery]=useState('')
 const filtered=movies.filter(m=>m.title.toLowerCase().includes(query.toLowerCase()))
 return <div className="page section-page"><div className="section-heading"><div><span className="eyebrow">DECEMBER 2026 · COMING SOON & SPECIAL SCREENINGS</span><h1>Movies on the big screen</h1><p className="muted">Upcoming releases, 2026 highlights and December re-releases. Dates can vary by country.</p></div><input className="search-input" placeholder="Search movies..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="movie-grid">{filtered.map(m=><MovieCard key={m.id} movie={m}/>)}</div></div>
}
