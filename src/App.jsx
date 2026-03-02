import { Routes, Route } from "react-router-dom"
import NavBar from "./components/NavBar"
import ProtectedRoute from "./components/ProtectedRoute"
import Footer from "./components/Footer"
import ErrorBoundary from "./components/ErrorBoundary"

import Login from "./pages/Login"
import Register from "./pages/Register"
import AdminDashboard from "./pages/AdminDashboard"
// UserDashboard replaced by role-specific dashboards
import StudentDashboard from "./pages/StudentDashboard"
import FacultyDashboard from "./pages/FacultyDashboard"
import WebinarPlayer from "./pages/WebinarPlayer"
import ResourceLibrary from "./pages/ResourceLibrary"
import Home from "./pages/Home"
import Webinars from "./pages/Webinars"
import RegisteredWebinars from "./pages/RegisteredWebinars"
import Payment from "./pages/Payment"
import CertificatePage from "./pages/CertificatePage"

import "./App.css"

function App() {
  return (
    <div className="app-container min-h-screen flex flex-col">
      <NavBar />

      <main className="flex-1 container">
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/admin/*"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/student-dashboard"
              element={
                <ProtectedRoute allowedRoles={["user"]}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/faculty-dashboard"
              element={
                <ProtectedRoute allowedRoles={["faculty"]}>
                  <FacultyDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="/webinar-player" element={<WebinarPlayer />} />
            <Route path="/webinars" element={<Webinars />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/certificate" element={<CertificatePage />} />
            <Route path="/webinar/:id" element={<WebinarPlayer />} />
            <Route
              path="/registered-webinars"
              element={
                <ProtectedRoute allowedRoles={["user"]}>
                  <RegisteredWebinars />
                </ProtectedRoute>
              }
            />
            <Route path="/resources" element={<ResourceLibrary />} />
          </Routes>
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  )
}

export default App