import { NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useWeather } from '../hooks/useWeather'

const navLinkClasses =
  'text-sm font-medium text-text-secondary-dark hover:text-text-primary-dark transition-colors'
const activeNavLinkClasses = 'text-sm font-bold text-text-primary-dark'

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const {
    search,
    isLoading,
    error,
    addCurrentLocationToSaved,
    isCurrentSaved,
    removeSavedLocation,
    currentWeather,
  } = useWeather()

  const [query, setQuery] = useState('')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!query.trim()) return
    try {
      await search(query.trim())
      setQuery('')
    } catch {
      // Keeping the query so the user can adjust and retry
    }
  }

  const handleToggleSaved = () => {
    if (!currentWeather) return
    if (isCurrentSaved) {
      const id = `${currentWeather.city}-${currentWeather.country}`.toLowerCase()
      removeSavedLocation(id)
    } else {
      addCurrentLocationToSaved()
    }
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light font-display text-text-primary-light dark:bg-background-dark dark:text-text-primary-dark">
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex h-full flex-col">
          <header className="flex items-center justify-between whitespace-nowrap border-b border-border-dark py-3">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3 text-text-primary-light dark:text-text-primary-dark">
                <span className="material-symbols-outlined text-3xl text-primary">thermostat</span>
                <h1 className="text-xl font-bold leading-tight tracking-tight">Weather App</h1>
              </div>
              <nav className="hidden items-center gap-6 md:flex">
                <NavLink
                  to="/"
                  className={({ isActive }) => (isActive ? activeNavLinkClasses : navLinkClasses)}
                >
                  Overview
                </NavLink>
                <NavLink
                  to="/forecast"
                  className={({ isActive }) => (isActive ? activeNavLinkClasses : navLinkClasses)}
                >
                  5-Day Forecast
                </NavLink>
                <NavLink
                  to="/saved"
                  className={({ isActive }) => (isActive ? activeNavLinkClasses : navLinkClasses)}
                >
                  Saved Locations
                </NavLink>
              </nav>
            </div>
            <div className="flex flex-1 justify-end px-4 sm:px-8">
              <form
                onSubmit={handleSubmit}
                className="flex h-11 w-full max-w-lg min-w-40 flex-col justify-center"
              >
                <div className="flex h-full w-full items-stretch rounded-lg">
                  <div className="flex items-center justify-center rounded-l-lg border border-r-0 border-border-dark bg-surface-dark px-4 text-text-secondary-dark">
                    <span className="material-symbols-outlined">search</span>
                  </div>
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg border border-l-0 border-border-dark bg-surface-dark px-4 text-base font-normal leading-normal text-text-primary-dark outline-none placeholder:text-text-secondary-dark focus:ring-2 focus:ring-inset focus:ring-primary dark:bg-surface-dark dark:text-text-primary-dark"
                    placeholder="Search for a city..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    className="ml-2 hidden h-full min-w-[100px] items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white sm:flex"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Searching...' : 'Search'}
                  </button>
                </div>
              </form>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSaved}
                disabled={!currentWeather}
                className={`flex h-10 min-w-[48px] items-center justify-center gap-2 rounded-lg border border-border-dark px-3 text-sm font-bold leading-normal tracking-[0.015em] ${
                  isCurrentSaved
                    ? 'bg-primary text-white'
                    : 'bg-surface-dark text-text-primary-dark hover:bg-opacity-80'
                }`}
              >
                <span className="material-symbols-outlined text-base">
                  {isCurrentSaved ? 'bookmark_added' : 'bookmark_add'}
                </span>
                <span className="hidden sm:inline">{isCurrentSaved ? 'Saved' : 'Save'}</span>
              </button>
              <button className="flex h-10 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-4 text-sm font-bold leading-normal tracking-[0.015em] text-white">
                <span className="truncate">Sign Up</span>
              </button>
              <button className="flex h-10 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-border-dark bg-surface-dark px-4 text-sm font-bold leading-normal tracking-[0.015em] text-text-primary-dark hover:bg-opacity-80">
                <span className="truncate">Log In</span>
              </button>
            </div>
          </header>
          {error ? (
            <div className="mt-4 rounded-lg border border-red-500 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          ) : null}
          <main key={pathname} className="mt-8 flex-1">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

