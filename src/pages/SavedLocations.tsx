import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWeather } from '../hooks/useWeather'
import { formatTemperature } from '../utils/format'

export function SavedLocationsPage() {
  const navigate = useNavigate()
  const {
    savedLocations,
    removeSavedLocation,
    loadSavedLocation,
    search,
    addCurrentLocationToSaved,
  } = useWeather()

  const [newLocation, setNewLocation] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [addError, setAddError] = useState<string | null>(null)

  const handleAddLocation = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!newLocation.trim()) return

    try {
      setIsAdding(true)
      setAddError(null)
      await search(newLocation.trim())
      addCurrentLocationToSaved()
      setNewLocation('')
    } catch (error) {
      setAddError(
        error instanceof Error ? error.message : 'Unable to add location. Please try again.',
      )
    } finally {
      setIsAdding(false)
    }
  }

  const handleViewDetails = async (id: string) => {
    await loadSavedLocation(id)
    navigate('/')
  }

  return (
    <div className="rounded-xl border border-border-dark bg-surface-dark p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          My Saved Locations
        </h1>
        <form onSubmit={handleAddLocation} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex h-11 w-full min-w-[200px] items-center overflow-hidden rounded-lg border border-border-dark bg-background-dark sm:w-64">
            <span className="material-symbols-outlined px-3 text-text-secondary-dark">add</span>
            <input
              className="flex-1 bg-transparent pr-3 text-sm text-white outline-none placeholder:text-text-secondary-dark"
              placeholder="Add a city…"
              value={newLocation}
              onChange={(event) => setNewLocation(event.target.value)}
              disabled={isAdding}
            />
          </div>
          <button
            type="submit"
            disabled={isAdding}
            className="flex h-11 min-w-[140px] items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-primary/60"
          >
            {isAdding ? 'Saving…' : 'Add New Location'}
          </button>
        </form>
      </div>
      {addError ? (
        <div className="mb-4 rounded-lg border border-red-500 bg-red-500/10 px-4 py-3 text-xs text-red-200">
          {addError}
        </div>
      ) : null}
      <div className="-mr-4 flex-grow space-y-4 overflow-y-auto pr-4">
        {savedLocations.length > 0 ? (
          savedLocations.map((location) => (
            <div
              key={location.id}
              className="group flex min-h-[96px] items-center justify-between gap-6 rounded-xl px-6 py-4 transition-colors duration-200 hover:bg-white/5"
            >
              <div className="flex items-center gap-6">
                <div className="flex size-16 items-center justify-center rounded-lg bg-white/5 text-white">
                  <span className="material-symbols-outlined !text-4xl text-primary">
                    {location.icon}
                  </span>
                </div>
                <div className="flex flex-col">
                  <p className="text-lg font-medium text-white">{location.city}</p>
                  <p className="text-base font-normal text-text-secondary-dark">{location.country}</p>
                  <p className="text-sm font-bold text-white">
                    {formatTemperature(location.temperature)} • {location.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 opacity-100 transition-opacity duration-200 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => handleViewDetails(location.id)}
                  className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary/20"
                >
                  <span className="material-symbols-outlined !text-2xl">visibility</span>
                  View
                </button>
                <button
                  type="button"
                  onClick={() => removeSavedLocation(location.id)}
                  className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                >
                  <span className="material-symbols-outlined !text-2xl">delete</span>
                  Remove
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-border-dark">
            <span className="material-symbols-outlined mb-4 text-4xl text-text-secondary-dark">
              bookmarks
            </span>
            <p className="text-sm text-text-secondary-dark">
              You have no saved locations yet. Add one using the field above.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

