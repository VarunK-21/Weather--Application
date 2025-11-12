import type { CurrentWeather, DailyForecast, WeatherSearchResult } from '../types/weather'
import { getWeatherIcon } from '../utils/weatherIcons'

const API_BASE = 'https://api.openweathermap.org/data/2.5'
const DEFAULT_UNITS: 'metric' = 'metric'

interface OpenWeatherCurrentResponse {
  coord: { lon: number; lat: number }
  weather: Array<{ id: number; main: string; description: string; icon: string }>
  base: string
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  visibility: number
  wind: { speed: number; deg: number }
  clouds: { all: number }
  dt: number
  sys: {
    type: number
    id: number
    country: string
    sunrise: number
    sunset: number
  }
  timezone: number
  id: number
  name: string
  cod: number
}

interface OpenWeatherForecastResponse {
  cod: string
  message: number
  cnt: number
  list: Array<{
    dt: number
    main: {
      temp: number
      feels_like: number
      temp_min: number
      temp_max: number
      pressure: number
      humidity: number
    }
    weather: Array<{ description: string; icon: string; main: string }>
    clouds: { all: number }
    wind: { speed: number; deg: number }
    visibility: number
    pop: number
    sys: { pod: string }
    dt_txt: string
  }>
  city: {
    id: number
    name: string
    coord: { lat: number; lon: number }
    country: string
    population: number
    timezone: number
    sunrise: number
    sunset: number
  }
}

const isDevelopment = import.meta.env.DEV

const apiKey = import.meta.env.VITE_WEATHER_API_KEY

if (!apiKey && isDevelopment) {
  console.warn(
    'Missing VITE_WEATHER_API_KEY. Set it in a .env file to enable weather fetching.',
  )
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Weather API request failed: ${response.status} ${errorText}`)
  }
  return response.json()
}

function transformCurrentWeather(data: OpenWeatherCurrentResponse): CurrentWeather {
  const condition = data.weather[0]
  const now = Date.now()

  return {
    city: data.name,
    country: data.sys.country,
    description: condition.description,
    icon: getWeatherIcon(condition.main),
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed * 3.6, // convert m/s to km/h
    visibility: data.visibility,
    pressure: data.main.pressure,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    timezoneOffset: data.timezone,
    updatedAt: now,
  }
}

function transformForecast(
  data: OpenWeatherForecastResponse,
  timezoneOffset: number,
): DailyForecast[] {
  const daysMap = new Map<
    string,
    {
      entries: OpenWeatherForecastResponse['list'][number][]
      high: number
      low: number
      representative: OpenWeatherForecastResponse['list'][number] | null
    }
  >()

  data.list.forEach((entry) => {
    const localDate = new Date((entry.dt + timezoneOffset) * 1000)
      .toISOString()
      .split('T')[0]

    if (!daysMap.has(localDate)) {
      daysMap.set(localDate, {
        entries: [],
        high: -Infinity,
        low: Infinity,
        representative: null,
      })
    }

    const record = daysMap.get(localDate)!
    record.entries.push(entry)
    record.high = Math.max(record.high, entry.main.temp_max)
    record.low = Math.min(record.low, entry.main.temp_min)

    const currentHour = new Date((entry.dt + timezoneOffset) * 1000).getUTCHours()
    const repHour = record.representative
      ? new Date((record.representative.dt + timezoneOffset) * 1000).getUTCHours()
      : null

    if (
      !record.representative ||
      Math.abs(currentHour - 12) < Math.abs((repHour ?? 0) - 12)
    ) {
      record.representative = entry
    }
  })

  const daily = Array.from(daysMap.entries())
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .slice(0, 5)
    .map(([date, record]) => {
      const representative = record.representative ?? record.entries[0]
      const timestamp = representative?.dt ?? Date.now() / 1000
      const description = representative?.weather[0]?.description ?? ''

      return {
        dayLabel: new Date((timestamp + timezoneOffset) * 1000).toLocaleDateString([], {
          weekday: 'short',
        }),
        date,
        timestamp,
        high: record.high,
        low: record.low,
        description,
        icon: getWeatherIcon(representative?.weather[0]?.main ?? ''),
      }
    })

  return daily
}

export async function searchWeather(city: string): Promise<WeatherSearchResult> {
  if (!apiKey) {
    throw new Error('Weather API key is not configured.')
  }

  const query = encodeURIComponent(city.trim())
  if (!query) {
    throw new Error('Please provide a city name.')
  }

  const [current, forecast] = await Promise.all([
    fetchJson<OpenWeatherCurrentResponse>(
      `${API_BASE}/weather?q=${query}&appid=${apiKey}&units=${DEFAULT_UNITS}`,
    ),
    fetchJson<OpenWeatherForecastResponse>(
      `${API_BASE}/forecast?q=${query}&appid=${apiKey}&units=${DEFAULT_UNITS}`,
    ),
  ])

  if (forecast.city.name.toLowerCase() !== current.name.toLowerCase()) {
    // Ensure consistent naming (handles cases like "New York" vs "New York City")
    current.name = forecast.city.name
  }

  const transformedCurrent = transformCurrentWeather(current)
  const daily = transformForecast(forecast, forecast.city.timezone)

  return {
    current: transformedCurrent,
    forecast: daily,
  }
}

