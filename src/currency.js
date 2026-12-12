import { useCinemaStore } from './store/useCinemaStore'

// Demo conversion rates from EGP. Replace with a live FX source only if a backend/API is added.
const rates = { EG: { currency:'EGP', rate:1, locale:'ar-EG' }, GB:{currency:'GBP',rate:0.016,locale:'en-GB'}, DE:{currency:'EUR',rate:0.019,locale:'de-DE'} }
export function formatMoney(egp, country) {
  const config = rates[country] || rates.EG
  return new Intl.NumberFormat(config.locale, { style:'currency', currency:config.currency, maximumFractionDigits: config.currency === 'EGP' ? 0 : 2 }).format(egp * config.rate)
}
export function useMoney() {
  const country = useCinemaStore(s=>s.country)
  return value => formatMoney(value, country)
}
