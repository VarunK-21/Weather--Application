export interface CurrentWeather {
  city: string
  country: string
  description: string
  icon: string
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  visibility: number
  pressure: number
  sunrise: number
  sunset: number
  timezoneOffset: number
  updatedAt: number
}

export interface ForecastEntry {
  date: string
  timestamp: number
  temperature: number
  temperatureMin: number
  temperatureMax: number
  description: string
  icon: string
  windSpeed: number
  humidity: number
}

export interface DailyForecast {
  dayLabel: string
  date: string
  timestamp: number
  high: number
  low: number
  description: string
  icon: string
}

export interface WeatherSearchResult {
  current: CurrentWeather
  forecast: DailyForecast[]
}

export interface SavedLocation {
  id: string
  city: string
  country: string
  temperature: number
  description: string
  icon: string
  updatedAt: number
  forecast: DailyForecast[]
}

