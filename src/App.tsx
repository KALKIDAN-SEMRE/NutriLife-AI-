import { Routes, Route, useLocation } from "react-router-dom"
import Landing from "./pages/Landing"
import SignUp from "./pages/SignUp"
import Login from "./pages/Login"
import Onboarding from "./pages/Onboarding"
import Dashboard from "./pages/Dashboard"
import RecipeAdvisor from "./pages/RecipeAdvisor"
import FoodDetail from "./pages/FoodDetail"
import NutritionLog from "./pages/NutritionLog"
import Navbar from "./components/Navbar"
import FloatingChat from "./components/FloatingChat"
import ProtectedRoute from "./components/ProtectedRoute"
import GuestRoute from "./components/GuestRoute"

export default function App() {
  const location = useLocation()
  const isAuthFlow =
    location.pathname === "/onboarding" ||
    location.pathname === "/signup" ||
    location.pathname === "/login"

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      {!isAuthFlow && <Navbar />}

      <main className="flex-1">
        <div key={location.pathname} className="min-h-full animate-fade-in">
          <Routes>
          <Route
            path="/"
            element={
              <GuestRoute>
                <Landing />
              </GuestRoute>
            }
          />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/onboarding"
            element={
              <ProtectedRoute>
                <Onboarding />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requireOnboarded>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recipes"
            element={
              <ProtectedRoute requireOnboarded>
                <RecipeAdvisor />
              </ProtectedRoute>
            }
          />
          <Route
            path="/foods/:id"
            element={
              <ProtectedRoute requireOnboarded>
                <FoodDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/log"
            element={
              <ProtectedRoute requireOnboarded>
                <NutritionLog />
              </ProtectedRoute>
            }
          />
          </Routes>
        </div>
      </main>

      {!isAuthFlow && <FloatingChat />}
    </div>
  )
}
