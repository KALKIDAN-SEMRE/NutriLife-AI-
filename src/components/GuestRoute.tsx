import { Navigate } from "react-router-dom"
import { useApp } from "../context/AppContext"

interface GuestRouteProps {
  children: React.ReactNode
}

/** Public pages (landing, login, signup) — redirect authenticated users away */
export default function GuestRoute({ children }: GuestRouteProps) {
  const { isAuthenticated, isOnboarded } = useApp()

  if (isAuthenticated) {
    return <Navigate to={isOnboarded ? "/dashboard" : "/onboarding"} replace />
  }

  return <>{children}</>
}
