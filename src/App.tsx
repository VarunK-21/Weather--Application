import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { WeatherProvider } from './context/WeatherContext'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { ForecastPage } from './pages/Forecast'
import { SavedLocationsPage } from './pages/SavedLocations'

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark')
    return () => {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  return (
    <WeatherProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/forecast" element={<ForecastPage />} />
            <Route path="/saved" element={<SavedLocationsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </WeatherProvider>
  )
}

