import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Film, ArrowRight } from 'lucide-react'
import { useCinemaStore } from '../store/useCinemaStore'
import { useTranslation } from 'react-i18next'
export default function Auth({register=false}) {
 const [name,setName]=useState(''),[email,setEmail]=useState(''),[password,setPassword]=useState('')
 const login=useCinemaStore(s=>s.login),navigate=useNavigate(),location=useLocation(),{t}=useTranslation()
 const submit=e=>{e.preventDefault();login({name:name||email.split('@')[0],email});navigate(location.state?.from||'/')}
 return <div className="auth-page"><div className="auth-art"><img src="/images/cinema-auth.svg" alt="Cinema seats"/><div><span className="eyebrow">YOUR PRIVATE CINEMA CLUB</span><h2>Every seat has<br/>a story.</h2></div></div><form className="auth-card" onSubmit={submit}><Link to="/" className="brand"><span className="brand-mark"><Film/></span>Cine<span>Verse</span></Link><span className="eyebrow">{register?'JOIN THE EXPERIENCE':'WELCOME BACK'}</span><h1>{register?t('createAccount'):t('welcome')}</h1><p className="muted">{t('demoNote')}</p>{register&&<label>{t('fullName')}<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Amr Ashraf"/></label>}<label>{t('email')}<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>{t('password')}<input required type="password" minLength="4" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••"/></label><button className="btn btn-primary full" type="submit">{register?t('register'):t('login')} <ArrowRight size={17}/></button><p className="auth-switch">{register?t('haveAccount'):t('noAccount')} <Link to={register?'/login':'/register'}>{register?t('login'):t('register')}</Link></p><small className="auth-disclaimer">No real authentication. Any valid email and password will work.</small></form></div>
}
