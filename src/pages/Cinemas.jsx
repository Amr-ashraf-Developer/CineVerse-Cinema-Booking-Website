import { useState } from 'react'
import { halls } from '../data'
import CinemaScene from '../components/CinemaScene'
import { useNavigate } from 'react-router-dom'
import { useCinemaStore } from '../store/useCinemaStore'
import { useMoney } from '../currency'
export default function Cinemas() {
 const navigate=useNavigate(), user=useCinemaStore(s=>s.user), money=useMoney()
 const [active,setActive]=useState(halls[0])
 return <div className="page section-page"><div className="section-heading"><div><span className="eyebrow">EXPLORE THE SPACE</span><h1>Our cinema halls</h1><p className="muted">Five unique ways to experience the magic of movies.</p></div></div><div className="hall-layout"><div className="hall-list">{halls.map((h,i)=><article className={`hall-card ${active.id===h.id?'hall-active':''}`} key={h.id} onClick={()=>setActive(h)}><div className="hall-number">0{i+1}</div><div className="hall-card-copy"><span className={`hall-tag ${h.type.toLowerCase()}`}>{h.type}</span><h3>{h.name}</h3><p>{h.capacity} seats · From {money(h.price)}</p></div><button className="small-btn" onClick={e=>{e.stopPropagation();navigate(user?`/booking/1?hall=${h.id}&time=18:30`:'/login')}}>Book hall</button></article>)}</div><div className="scene-panel"><div className="scene-label"><span>INTERACTIVE 3D HALL PREVIEW</span><b>{active.name} · {active.type}</b></div><CinemaScene type={active.type}/></div></div></div>
}
