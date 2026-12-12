import { Navigate, useLocation } from 'react-router-dom'
import { useCinemaStore } from '../store/useCinemaStore'
export default function ProtectedRoute({ children }) {
 const user = useCinemaStore(s => s.user)
 const location = useLocation()
 return user ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />
}
