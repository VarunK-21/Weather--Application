import { useMemo } from 'react'
import { useWeather } from '../hooks/useWeather'
import {
  formatDateLabel,
  formatLocalDateTime,
  formatPercentage,
  formatSpeed,
  formatTemperature,
} from '../utils/format'

export function ForecastPage() {
  const { currentWeather, forecast, isLoading } = useWeather()

  const metricItems = useMemo(() => {
    if (!currentWeather) return []
    return [
      {
        label: 'Feels Like',
        icon: 'thermostat',
        value: formatTemperature(currentWeather.feelsLike),
      },
      {
        label: 'Wind Speed',
        icon: 'air',
        value: formatSpeed(currentWeather.windSpeed),
      },
      {
        label: 'Humidity',
        icon: 'water_drop',
        value: formatPercentage(currentWeather.humidity),
      },
      {
        label: 'Visibility',
        icon: 'visibility',
        value: `${Math.round(currentWeather.visibility / 1000)} km`,
      },
    ]
  }, [currentWeather])

  const temperatureTrend = useMemo(
    () =>
      forecast.map((day) => ({
        label: day.dayLabel,
        high: day.high,
        low: day.low,
      })),
    [forecast],
  )

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <section className="flex flex-col gap-6 lg:col-span-1">
        <div className="rounded-xl border border-border-dark bg-surface-dark p-6 shadow-sm">
          {currentWeather ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <p className="text-3xl font-black leading-tight tracking-tight text-white">
                    {currentWeather.city}, {currentWeather.country}
                  </p>
                  <p className="text-base font-normal leading-normal text-text-secondary-dark">
                    {formatLocalDateTime(currentWeather.timezoneOffset, [], {
                      weekday: 'long',
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </p>
                  <p className="text-base font-normal leading-normal text-text-secondary-dark">
                    {formatDateLabel(currentWeather.updatedAt / 1000, currentWeather.timezoneOffset)}
                  </p>
                  <p className="text-base font-normal leading-normal text-text-secondary-dark">
                    {currentWeather.description}
                  </p>
                </div>
                <span className="material-symbols-outlined text-5xl text-text-secondary-dark">
                  {currentWeather.icon}
                </span>
              </div>
              <h2 className="pb-4 pt-8 text-left text-7xl font-bold leading-tight text-white">
                {formatTemperature(currentWeather.temperature)}
              </h2>
              <div className="grid grid-cols-2 gap-x-4">
                {metricItems.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center gap-3 border-t border-border-dark py-4"
                  >
                    <span className="material-symbols-outlined text-xl text-primary">
                      {metric.icon}
                    </span>
                    <div className="flex flex-col">
                      <p className="text-sm font-normal leading-normal text-text-secondary-dark">
                        {metric.label}
                      </p>
                      <p className="text-sm font-bold leading-normal text-white">{metric.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex min-h-[320px] w-full items-center justify-center rounded-lg border border-dashed border-border-dark bg-background-dark/40 text-sm text-text-secondary-dark">
              Search for a city to see forecast details.
            </div>
          )}
        </div>
      </section>
      <section className="flex flex-col gap-6 lg:col-span-2">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-[22px] font-bold leading-tight tracking-tight text-white">
            5-Day Forecast
          </h2>
          {isLoading && <span className="text-xs text-text-secondary-dark">Updating…</span>}
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {forecast.length > 0 ? (
            forecast.map((day) => (
              <div
                key={day.date}
                className="flex flex-col items-center gap-4 rounded-xl border border-border-dark bg-surface-dark p-4 text-center shadow-sm"
              >
                <p className="font-bold text-white">{day.dayLabel}</p>
                <span className="material-symbols-outlined text-4xl text-primary">{day.icon}</span>
                <div className="flex items-baseline gap-2">
                  <p className="text-lg font-bold text-white">{formatTemperature(day.high)}</p>
                  <p className="text-sm text-text-secondary-dark">{formatTemperature(day.low)}</p>
                </div>
                <p className="text-xs capitalize text-text-secondary-dark/80">{day.description}</p>
              </div>
            ))
          ) : (
            <div className="col-span-full rounded-xl border border-dashed border-border-dark p-6 text-sm text-text-secondary-dark">
              Forecast data will appear once you search for a city.
            </div>
          )}
        </div>
        <div className="rounded-xl border border-border-dark bg-surface-dark p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Temperature Trend</h3>
            <div className="flex items-center gap-4 text-sm text-text-secondary-dark">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-3 rounded-full bg-amber-400" />
                <span>High</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-3 rounded-full bg-sky-400" />
                <span>Low</span>
              </div>
            </div>
          </div>
          {temperatureTrend.length > 0 ? (
            <div className="flex h-48 w-full items-end justify-between gap-2 text-center text-sm">
              {(() => {
                const highs = temperatureTrend.map((item) => item.high)
                const lows = temperatureTrend.map((item) => item.low)
                const max = Math.max(...highs)
                const min = Math.min(...lows)
                const range = Math.max(1, max - min)

                return temperatureTrend.map((entry) => {
                  const highHeight = ((entry.high - min) / range) * 70 + 30
                  return (
                    <div
                      key={entry.label}
                      className="flex h-full flex-1 flex-col items-center justify-end"
                    >
                      <span className="font-semibold text-amber-400">
                        {formatTemperature(entry.high)}
                      </span>
                      <div
                        className="my-1.5 w-3 rounded-full bg-gradient-to-t from-sky-400 to-amber-400"
                        style={{ height: `${Math.max(20, highHeight)}%` }}
                      />
                      <span className="font-semibold text-sky-400">
                        {formatTemperature(entry.low)}
                      </span>
                      <span className="mt-2 text-xs text-text-secondary-dark">{entry.label}</span>
                    </div>
                  )
                })
              })()}
            </div>
          ) : (
            <div className="flex h-48 items-center justify-center rounded-lg border border-dashed border-border-dark text-sm text-text-secondary-dark">
              Temperature trends will display once forecast data is available.
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

