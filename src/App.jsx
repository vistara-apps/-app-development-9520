import React, { useState } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { DataProvider } from './contexts/DataContext'
import { NotificationProvider } from './contexts/NotificationContext'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import Events from './pages/Events'
import Bookings from './pages/Bookings'
import Payments from './pages/Payments'
import Sponsors from './pages/Sponsors'
import Login from './pages/Login'
import LandingPage from './pages/LandingPage'

function AppContent() {
  const { user, isAuthenticated } = useAuth()
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isAuthenticated) {
    return currentPage === 'login' ? (
      <Login onBackToHome={() => setCurrentPage('home')} />
    ) : (
      <LandingPage onLogin={() => setCurrentPage('login')} />
    )
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'members':
        return <Members />
      case 'events':
        return <Events />
      case 'bookings':
        return <Bookings />
      case 'payments':
        return <Payments />
      case 'sponsors':
        return <Sponsors />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-bg">
      <Sidebar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </DataProvider>
    </AuthProvider>
  )
}

export default App