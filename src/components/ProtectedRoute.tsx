import { Navigate, useLocation } from "react-router-dom"
import { useApp } from "../context/AppContext"

interface ProtectedRouteProps {
  children: React.ReactNode
  requireOnboarded?: boolean
}

export default function ProtectedRoute({
  children,
  requireOnboarded = false,
}: ProtectedRouteProps) {
  const { isAuthenticated, isOnboarded } = useApp()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/signup" state={{ from: location.pathname }} replace />
  }

  if (requireOnboarded && !isOnboarded) {
    return <Navigate to="/onboarding" replace />
  }

  return <>{children}</>
}
