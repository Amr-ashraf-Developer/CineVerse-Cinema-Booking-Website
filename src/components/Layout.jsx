import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Film, Clapperboard, UserRound, Sun, Moon, Languages, LogOut, Ticket } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import { useCinemaStore } from '../store/useCinemaStore'

export default function Layout({ children }) {
 const { t, i18n } = useTranslation()
 const { user, logout, theme, setTheme, country, setCountry } = useCinemaStore()
 const navigate = useNavigate()
 const changeLang = (e) => { i18n.changeLanguage(e.target.value); localStorage.setItem('cv-language', e.target.value); document.documentElement.dir = e.target.value === 'ar' ? 'rtl' : 'ltr' }
 const signOut = () => { logout(); navigate('/login') }
 useEffect(()=>{ document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr' }, [i18n.language])
 return <div className="app-shell">
  <header className="topbar">
   <Link to="/" className="brand"><span className="brand-mark"><Film size={23}/></span>Cine<span>Verse</span></Link>
   <nav className="main-nav">
    <NavLink to="/">{t('home')}</NavLink><NavLink to="/movies">{t('movies')}</NavLink><NavLink to="/cinemas">{t('cinemas')}</NavLink><NavLink to="/about">{t('about')}</NavLink>
   </nav>
   <div className="top-actions">
    <label className="language"><Languages size={16}/><select value={i18n.language} onChange={changeLang}><option value="en">EN</option><option value="ar">AR</option><option value="de">DE</option></select></label>
    <label className="country-select" title="Choose country"><select aria-label="Country and currency" value={country} onChange={e=>setCountry(e.target.value)}><option value="EG">🇪🇬 Egypt · EGP</option><option value="GB">🇬🇧 UK · GBP</option><option value="DE">🇩🇪 Germany · EUR</option></select></label>
    <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
    {user ? <><Link className="profile-link" to="/profile"><UserRound size={17}/>{t('profile')}</Link><button className="icon-btn" onClick={signOut} title={t('logout')}><LogOut size={17}/></button></> : <Link className="login-link" to="/login">{t('login')}</Link>}
   </div>
  </header>
  <main>{children}</main>
  <footer className="footer"><div className="brand"><span className="brand-mark"><Film size={20}/></span>Cine<span>Verse</span></div><p>© 2026 CineVerse. Made for movie lovers.</p><span className="demo-pill">FRONTEND DEMO</span></footer>
 </div>
}
