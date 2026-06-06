import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import ProtectedRoute from './components/admin/ProtectedRoute'

import Index from './pages/Index'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import About from './pages/About'
import Menu from './pages/Menu'
import Contact from './pages/Contact'

// Admin pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import ProductForm from './pages/admin/ProductForm'

const ScrollToTop = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''))
      if (element) {
        setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100)
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
    }
  }, [pathname, hash])

  return null
}

// Public layout (with Navbar + Footer)
const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
    <Footer />
  </>
)

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LanguageProvider>
        <ScrollToTop />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PublicLayout><Index /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/menu" element={<PublicLayout><Menu /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>}
          />
          <Route
            path="/admin/products"
            element={<ProtectedRoute><AdminProducts /></ProtectedRoute>}
          />
          <Route
            path="/admin/products/new"
            element={<ProtectedRoute><ProductForm /></ProtectedRoute>}
          />
          <Route
            path="/admin/products/edit/:id"
            element={<ProtectedRoute><ProductForm /></ProtectedRoute>}
          />
        </Routes>
      </LanguageProvider>
    </AuthProvider>
    </ThemeProvider>
  )
}

export default App
