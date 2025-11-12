import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { searchWeather } from '../services/weatherApi'
import type { CurrentWeather, DailyForecast, SavedLocation } from '../types/weather'

const STORAGE_KEY = 'weather-app:saved-locations'
const DEFAULT_CITY = 'London'

type Units = 'metric' | 'imperial'

interface WeatherContextValue {
  currentWeather: CurrentWeather | null
  forecast: DailyForecast[]
  selectedCity: string
  isLoading: boolean
  error: string | null
  units: Units
  search: (city: string) => Promise<void>
  refresh: () => Promise<void>
  savedLocations: SavedLocation[]
  addCurrentLocationToSaved: () => void
  removeSavedLocation: (id: string) => void
  loadSavedLocation: (id: string) => Promise<void>
  isCurrentSaved: boolean
  lastSearchedAt: number | null
}

const WeatherContext = createContext<WeatherContextValue | undefined>(undefined)

const readSavedLocations = (): SavedLocation[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    return JSON.parse(stored) as SavedLocation[]
  } catch (error) {
    console.warn('Unable to parse saved locations', error)
    return []
  }
}

const persistSavedLocations = (locations: SavedLocation[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations))
  } catch (error) {
    console.warn('Unable to persist saved locations', error)
  }
}

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather | null>(null)
  const [forecast, setForecast] = useState<DailyForecast[]>([])
  const [selectedCity, setSelectedCity] = useState(DEFAULT_CITY)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [units] = useState<Units>('metric')
  const [savedLocations, setSavedLocations] = useState<SavedLocation[]>(() => readSavedLocations())
  const [lastSearchedAt, setLastSearchedAt] = useState<number | null>(null)

  const executeSearch = useCallback(
    async (city: string) => {
      const trimmed = city.trim()
      if (!trimmed) {
        setError('Please enter a city name.')
        return
      }

      try {
        setIsLoading(true)
        setError(null)
        const result = await searchWeather(trimmed)
        setCurrentWeather(result.current)
        setForecast(result.forecast)
        setSelectedCity(`${result.current.city}, ${result.current.country}`)
        setLastSearchedAt(Date.now())
      } catch (err) {
        console.error(err)
        const message =
          err instanceof Error ? err.message : 'Unable to fetch weather data. Please try again.'
        setError(message)
        throw err instanceof Error ? err : new Error(message)
      } finally {
        setIsLoading(false)
      }
    },
    [setCurrentWeather, setForecast, setSelectedCity],
  )

  const refresh = useCallback(async () => {
    if (!selectedCity) return
    const city = selectedCity.split(',')[0]
    await executeSearch(city)
  }, [executeSearch, selectedCity])

  useEffect(() => {
    executeSearch(DEFAULT_CITY).catch((err) => console.error('Failed to fetch default city', err))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    persistSavedLocations(savedLocations)
  }, [savedLocations])

  const addCurrentLocationToSaved = useCallback(() => {
    if (!currentWeather || forecast.length === 0) return

    const id = `${currentWeather.city}-${currentWeather.country}`.toLowerCase()
    const payload: SavedLocation = {
      id,
      city: currentWeather.city,
      country: currentWeather.country,
      temperature: currentWeather.temperature,
      description: currentWeather.description,
      icon: currentWeather.icon,
      updatedAt: Date.now(),
      forecast,
    }

    setSavedLocations((prev) => {
      const index = prev.findIndex((location) => location.id === id)
      if (index >= 0) {
        const next = [...prev]
        next[index] = payload
        return next
      }
      return [payload, ...prev]
    })
  }, [currentWeather, forecast])

  const removeSavedLocation = useCallback((id: string) => {
    setSavedLocations((prev) => prev.filter((location) => location.id !== id))
  }, [])

  const loadSavedLocation = useCallback(
    async (id: string) => {
      const found = savedLocations.find((location) => location.id === id)
      if (!found) return
      await executeSearch(found.city)
    },
    [executeSearch, savedLocations],
  )

  const isCurrentSaved = useMemo(() => {
    if (!currentWeather) return false
    const id = `${currentWeather.city}-${currentWeather.country}`.toLowerCase()
    return savedLocations.some((location) => location.id === id)
  }, [currentWeather, savedLocations])

  const value = useMemo<WeatherContextValue>(
    () => ({
      currentWeather,
      forecast,
      selectedCity,
      isLoading,
      error,
      units,
      search: executeSearch,
      refresh,
      savedLocations,
      addCurrentLocationToSaved,
      removeSavedLocation,
      loadSavedLocation,
      isCurrentSaved,
      lastSearchedAt,
    }),
    [
      currentWeather,
      forecast,
      selectedCity,
      isLoading,
      error,
      units,
      executeSearch,
      refresh,
      savedLocations,
      addCurrentLocationToSaved,
      removeSavedLocation,
      loadSavedLocation,
      isCurrentSaved,
      lastSearchedAt,
    ],
  )

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>
}

export function useWeatherContext() {
  const context = useContext(WeatherContext)
  if (!context) {
    throw new Error('useWeatherContext must be used within a WeatherProvider')
  }
  return context
}

