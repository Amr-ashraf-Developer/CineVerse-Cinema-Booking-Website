import { create } from 'zustand'

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const persist = (key, value) => localStorage.setItem(key, JSON.stringify(value))

export const useCinemaStore = create((set, get) => ({
  user: read('cv-user', null),
  bookings: read('cv-bookings', []),
  theme: localStorage.getItem('cv-theme') || 'dark',
  country: localStorage.getItem('cv-country') || 'EG',
  setCountry: (country) => { localStorage.setItem('cv-country', country); set({ country }) },
  login: (user) => { persist('cv-user', user); set({ user }) },
  logout: () => { localStorage.removeItem('cv-user'); set({ user:null }) },
  addBooking: (booking) => {
    const bookings = [booking, ...get().bookings]
    persist('cv-bookings', bookings); set({ bookings })
  },
  setTheme: (theme) => { localStorage.setItem('cv-theme', theme); set({ theme }) }
}))
