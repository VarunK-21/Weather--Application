import { useMemo } from 'react'
import { useWeather } from '../hooks/useWeather'
import { formatLocalDateTime, formatPercentage, formatSpeed, formatTemperature } from '../utils/format'
import type { CurrentWeather } from '../types/weather'

const metricConfig: Array<{
  label: string
  icon: string
  format: (value: number) => string
  getValue: (weather: CurrentWeather) => number
}> = [
  {
    label: 'Humidity',
    icon: 'humidity_percentage',
    format: (value: number) => formatPercentage(value),
    getValue: (weather) => weather.humidity,
  },
  {
    label: 'Wind Speed',
    icon: 'air',
    format: (value: number) => formatSpeed(value),
    getValue: (weather) => weather.windSpeed,
  },
  {
    label: 'Feels Like',
    icon: 'thermostat',
    format: (value: number) => formatTemperature(value),
    getValue: (weather) => weather.feelsLike,
  },
  {
    label: 'Pressure',
    icon: 'speed',
    format: (value: number) => `${Math.round(value)} hPa`,
    getValue: (weather) => weather.pressure,
  },
]

export function Dashboard() {
  const { currentWeather, forecast, isLoading } = useWeather()

  const metrics = useMemo(() => {
    if (!currentWeather) return []
    return metricConfig.map((metric) => ({
      ...metric,
      value: metric.format(metric.getValue(currentWeather)),
    }))
  }, [currentWeather])

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <section className="rounded-xl border border-border-dark bg-surface-dark p-6 lg:col-span-2">
        {isLoading && !currentWeather ? (
          <div className="flex h-full flex-col justify-between animate-pulse space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="h-8 w-40 rounded bg-background-dark" />
                <div className="h-4 w-48 rounded bg-background-dark" />
                <div className="h-20 w-32 rounded bg-background-dark" />
                <div className="h-6 w-48 rounded bg-background-dark" />
              </div>
              <div className="h-32 w-32 rounded-full bg-background-dark" />
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-border-dark pt-6 md:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="space-y-4 rounded-lg bg-background-dark p-4">
                  <div className="h-4 w-24 rounded bg-surface-dark" />
                  <div className="h-6 w-16 rounded bg-surface-dark" />
                </div>
              ))}
            </div>
          </div>
        ) : currentWeather ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold">
                  {currentWeather.city}, {currentWeather.country}
                </h2>
                <p className="text-base font-normal leading-normal text-text-secondary-dark">
                  {formatLocalDateTime(currentWeather.timezoneOffset)}
                </p>
                <p className="pt-4 text-7xl font-bold text-white">
                  {formatTemperature(currentWeather.temperature)}
                </p>
                <p className="text-lg font-medium capitalize text-text-secondary-dark">
                  {currentWeather.description}
                </p>
              </div>
              <div className="flex-shrink-0">
                <span className="material-symbols-outlined text-9xl text-text-primary-dark">
                  {currentWeather.icon}
                </span>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border-dark pt-6 md:grid-cols-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-2 rounded-lg bg-background-dark p-4">
                  <div className="flex items-center gap-2 text-sm text-text-secondary-dark">
                    <span className="material-symbols-outlined">{metric.icon}</span>
                    <span>{metric.label}</span>
                  </div>
                  <p className="text-xl font-bold text-white">{metric.value}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex h-full min-h-[280px] items-center justify-center rounded-lg border border-dashed border-border-dark bg-background-dark/40">
            <p className="text-sm text-text-secondary-dark">
              Search for a city to see current weather conditions.
            </p>
          </div>
        )}
      </section>
      <aside className="rounded-xl border border-border-dark bg-surface-dark p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold leading-tight tracking-tight">5-Day Forecast</h2>
          {isLoading && <span className="text-xs text-text-secondary-dark">Updating…</span>}
        </div>
        <div className="mt-4 flex flex-col gap-4">
          {forecast.length > 0 ? (
            forecast.map((day) => (
              <div
                key={day.date}
                className="flex items-center justify-between rounded-lg bg-background-dark p-3"
              >
                <p className="w-12 font-bold">{day.dayLabel}</p>
                <span className="material-symbols-outlined text-2xl text-text-primary-dark">
                  {day.icon}
                </span>
                <div className="text-right text-text-secondary-dark">
                  <p className="w-24">
                    {formatTemperature(day.high)} / {formatTemperature(day.low)}
                  </p>
                  <p className="text-xs capitalize text-text-secondary-dark/80">{day.description}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-lg border border-dashed border-border-dark p-6 text-sm text-text-secondary-dark">
              Forecast data will appear here once you search for a city.
            </div>
          )}
        </div>
      </aside>
    </div>
  )
}

